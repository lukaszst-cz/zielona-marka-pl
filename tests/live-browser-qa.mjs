import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
// The QA runtime is installed separately from the production app dependencies.
const { chromium } = await import(process.env.BROWSER_QA_PLAYWRIGHT_ENTRY || "playwright");

/* Production smoke checks — never POST or submit a real inquiry. */
const base = (process.env.BROWSER_QA_URL || "https://zielona-marka.pl").replace(/\/$/, "");
const dir = "browser-qa-artifacts";
mkdirSync(dir, { recursive: true });
const result = { base, checkedAt: new Date().toISOString(), checks: [], screenshots: [], warnings: [], assetFailures: [], privacyProtections: { blockedCloudflareAnalytics: 0 } };
const routes = [
  ["/", "home"], ["/oferta", "offer"], ["/dtp", "dtp"],
  ["/opieka-nad-strona", "care"], ["/poradnik", "blog"],
  ["/poradnik/ile-kosztuje-projekt-gazetki", "article-dtp"],
  ["/poradnik/ile-kosztuje-strona-dla-malej-firmy", "article-www"],
  ["/modernizacja-strony", "modernization"],
  ["/bezplatna-koncepcja-strony?fbclid=qa-check", "free-concept"],
  ["/usprawnienia-firmy", "improvements"],
  ["/projektuj-strone", "studio"],
  ["/standardy-jakosci", "quality-hub"],
  ["/standard-jakosci", "quality-process"],
  ["/standard-dtp", "quality-prepress"],
];
async function check(name, fn) {
  try {
    const info = await fn();
    result.checks.push({ name, status: "pass", ...(info && { info }) });
    process.stdout.write("PASS " + name + "\n");
  } catch (error) {
    result.checks.push({ name, status: "fail", error: String(error?.message || error).slice(0, 650) });
    process.stderr.write("FAIL " + name + ": " + error + "\n");
  }
}
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
try {
  for (const size of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
    ...(process.env.BROWSER_QA_FULL === "1" ? [
      { name: "tablet", width: 768, height: 1024 },
      { name: "laptop", width: 1024, height: 900 },
      { name: "compact", width: 320, height: 720 },
    ] : []),
  ]) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1,
      reducedMotion: "reduce", locale: "pl-PL",
    });
    await context.addInitScript(() => {
      try { localStorage.setItem("zm_analytics_consent", "denied"); } catch { /* Storage may be blocked by privacy controls. */ }
    });
    const page = await context.newPage();
    const analyticsRequestsWithoutConsent = [];
    const failedJsChunks = [];
    page.on("response", response => {
      const url = new URL(response.url());
      const status = response.status();
      if (url.pathname.startsWith("/_next/static/chunks/") && status >= 400) {
        failedJsChunks.push({ path: url.pathname, status });
      }
      if (url.origin === new URL(base).origin && status >= 400 &&
          /\.(?:js|css|svg|webp|png|jpe?g|woff2?|mp4|ico)$/i.test(url.pathname)) {
        const assetFailure = {
          viewport: size.name,
          route: new URL(page.url()).pathname,
          path: url.pathname,
          status,
          cfCache: response.headers()["cf-cache-status"] ?? "unknown",
        };
        if (result.assetFailures.length < 60 && !result.assetFailures.some(item =>
          item.viewport === assetFailure.viewport && item.route === assetFailure.route &&
          item.path === assetFailure.path && item.status === assetFailure.status)) {
          result.assetFailures.push(assetFailure);
        }
      }
    });
    page.on("request", request => {
      const address = new URL(request.url());
      if ((address.hostname === "www.googletagmanager.com" && address.pathname.startsWith("/gtag/js"))
        || ["www.google-analytics.com", "region1.google-analytics.com"].includes(address.hostname)) {
        analyticsRequestsWithoutConsent.push(address.origin + address.pathname);
      }
    });
    page.on("pageerror", error => {
      if (result.warnings.length < 50) result.warnings.push({ viewport: size.name, javascript: String(error.message).slice(0, 320) });
    });
    page.on("console", msg => {
      if (msg.type() !== "error") return;
      const message = msg.text();
      if (message.includes("Refused to load the script") && message.includes("static.cloudflareinsights.com/beacon.min.js") && message.includes("Content Security Policy")) {
        result.privacyProtections.blockedCloudflareAnalytics += 1;
        return;
      }
      if (result.warnings.length < 50) result.warnings.push({ viewport: size.name, consoleError: message.slice(0, 320) });
    });
    for (const [route, key] of routes) {
      await check(size.name + " " + route + " renders and captures", async () => {
        const response = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 45000 });
        assert.ok(response?.ok(), "HTTP " + response?.status());
        await page.locator("main").first().waitFor({ state: "visible", timeout: 15000 });
        await page.evaluate(async () => { await document.fonts.ready; });
        const metrics = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
          title: document.title,
          text: document.body.innerText.length,
        }));
        if (metrics.text <= 200) {
          // A transient edge response or a streamed document can be temporarily
          // empty. Retry once, then report the actual page state on failure.
          await page.waitForFunction(() => document.body.innerText.length > 200, null, { timeout: 6000 }).catch(() => {});
          metrics.text = await page.evaluate(() => document.body.innerText.length);
          if (metrics.text <= 200) {
            const secondResponse = await page.reload({ waitUntil: "domcontentloaded", timeout: 45000 });
            assert.ok(secondResponse?.ok(), route + " retry returned HTTP " + secondResponse?.status());
            await page.locator("main").first().waitFor({ state: "visible", timeout: 15000 });
            await page.waitForFunction(() => document.body.innerText.length > 200, null, { timeout: 6000 }).catch(() => {});
            const retried = await page.evaluate(() => ({
              width: document.documentElement.scrollWidth,
              viewport: innerWidth,
              title: document.title,
              text: document.body.innerText.length,
              mainText: document.querySelector("main")?.innerText?.slice(0, 120) ?? "",
            }));
            metrics.width = retried.width;
            metrics.viewport = retried.viewport;
            metrics.title = retried.title;
            metrics.text = retried.text;
            assert.ok(metrics.text > 200,
              route + " empty after one navigation retry; status=" + secondResponse.status() +
              "; title=" + retried.title + "; main=" + JSON.stringify(retried.mainText));
          }
        }
        assert.ok(metrics.text > 200, "Empty public page after content readiness wait");
        const visibleNameForms = await page.evaluate(() => {
          const text = [document.body.innerText, document.title,
            document.querySelector('meta[name="description"]')?.content || '',
            document.querySelector('meta[property="og:title"]')?.content || '',
            document.querySelector('meta[property="og:description"]')?.content || ''].join(' ');
          return [...text.matchAll(/zielon[\p{L}]*\s+mark[\p{L}]*/giu)].map(match => match[0].replace(/\s+/g, " ").trim());
        });
        assert.deepEqual(
          visibleNameForms.filter(value => value !== "Zielona Marka" && value !== "ZIELONA MARKA"),
          [],
          route + " uses a declined or inconsistent Zielona Marka name"
        );
        const overlappingActions = await page.evaluate(() => {
          const visible = (node) => {
            const rect = node.getBoundingClientRect();
            const css = getComputedStyle(node);
            return rect.width > 1 && rect.height > 1 && css.visibility !== "hidden" && css.display !== "none";
          };
          const collides = (left, right) => {
            const a = left.getBoundingClientRect(), b = right.getBoundingClientRect();
            return Math.min(a.right, b.right) - Math.max(a.left, b.left) > 4 &&
              Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4;
          };
          const errors = [];
          const groups = document.querySelectorAll(
            ".zmh-actions, .hero-actions, .zm-mega-quick-actions, .zmh-social-panel-links, .zm-footer-social-links"
          );
          for (const group of groups) {
            if (!visible(group)) continue;
            const items = [...group.querySelectorAll(":scope > a, :scope > button")].filter(visible);
            for (let i = 0; i < items.length; i++) {
              for (let j = i + 1; j < items.length; j++) {
                if (collides(items[i], items[j])) {
                  errors.push(group.className + ": " + items[i].innerText.slice(0, 45) +
                    " / " + items[j].innerText.slice(0, 45));
                }
              }
            }
          }
          const header = document.querySelector(".zm-header");
          const brand = header?.querySelector(".zm-brand");
          const menuToggle = header?.querySelector(".zm-mobile-menu > summary");
          if (brand && menuToggle && visible(brand) && visible(menuToggle) && collides(brand, menuToggle)) {
            errors.push("Brand collides with mobile menu toggle");
          }
          return errors;
        });
        assert.deepEqual(overlappingActions, [], route + " overlapping CTA controls");
        const contactDockState = await page.evaluate(() => {
          const dock = document.querySelector(".zm-contact-dock");
          if (!dock) return { exists: false };
          const assistant = dock.querySelector(".demo-assistant");
          const whatsapp = dock.querySelector(".whatsapp-float");
          const style = (el) => el ? getComputedStyle(el).position : "missing";
          return { exists: true, assistant: style(assistant), whatsapp: style(whatsapp) };
        });
        if (route === "/") {
          assert.equal(await page.locator(".zc-whatsapp-float").count(), 1, "Homepage WhatsApp button missing");
        } else {
          assert.equal(contactDockState.exists, true, route + " contact dock missing");
          assert.notEqual(contactDockState.assistant, "fixed", route + " assistant obstructs reading");
          assert.notEqual(contactDockState.whatsapp, "fixed", route + " WhatsApp obstructs reading");
        }
        const oversizedCtas = await page.evaluate(() => [...document.querySelectorAll(".hero-actions > a")]
          .filter(link => {
            const rect = link.getBoundingClientRect();
            const css = getComputedStyle(link);
            return rect.height > 105 && css.display !== "none" && css.visibility !== "hidden";
          })
          .map(link => ({ label: link.textContent?.trim().slice(0, 55), height: Math.round(link.getBoundingClientRect().height) })));
        assert.deepEqual(oversizedCtas, [], route + " CTA grows beyond expected mobile height");

        if (metrics.width > metrics.viewport + 8) {
          const overflowPx = metrics.width - metrics.viewport;
          result.warnings.push({ viewport: size.name, route, overflowPx });
          if (process.env.BROWSER_QA_FULL === "1") {
            assert.fail(route + " exceeds " + metrics.viewport + "px viewport by " + overflowPx + "px");
          }
        }
        const path = dir + "/" + size.name + "-" + key + ".png";
        await page.evaluate(() => {
          for (const img of document.querySelectorAll('img[loading="lazy"]')) img.loading = "eager";
        });
        await page.waitForTimeout(250);
        await page.screenshot({ path, fullPage: true, animations: "disabled", timeout: 45000 });
        result.screenshots.push(path);
        return metrics;
      });
    }
    await check(size.name + ": Free concept form works with Facebook link", async () => {
      const response = await page.goto(base + "/bezplatna-koncepcja-strony?fbclid=qa-check", {
        waitUntil: "domcontentloaded", timeout: 45000,
      });
      assert.ok(response?.ok(), "Landing page not available");
      const form = page.locator("form.zm-concept-form");
      await form.waitFor({ state: "visible", timeout: 15000 });
      assert.equal(await form.locator('input[name="mode"]').count(), 5, "Missing project choices");
      assert.equal(await form.getAttribute("action"), "/api/inquiries");
      await form.locator(".zm-concept-change summary").click();
      await form.locator('input[name="mode"][value="logo"]').check();
      await page.waitForFunction(() =>
        document.querySelector(".zm-concept-picked strong")?.textContent?.includes("logo"),
        null, { timeout: 10000 });
      assert.ok(await form.locator('input[name="mode"][value="logo"]').isChecked());

      await form.locator('input[name="mode"][value="new"]').check();
      await page.waitForFunction(() =>
        document.querySelector(".zm-concept-picked strong")?.textContent?.includes("nowej firmy"),
        null, { timeout: 10000 });
      assert.ok(await form.locator('input[name="mode"][value="new"]').isChecked());
      assert.ok(await form.locator('textarea[name="details"]').isVisible(), "Description field hidden");
      assert.ok(await form.locator('input[name="email"]').isVisible(), "Email field hidden");
      assert.ok(await form.locator('input[name="consent"]').isVisible(), "Consent field hidden");

      await page.goto(base + "/bezplatna-koncepcja-strony?fbclid=qa-check&typ=promo", {
        waitUntil: "domcontentloaded", timeout: 45000,
      });
      await page.waitForFunction(() =>
        document.querySelector('form.zm-concept-form input[name="mode"][value="promo"]')?.checked === true,
        null, { timeout: 10000 });
      assert.ok((await page.locator(".zm-concept-picked strong").innerText()).includes("gazetki"));
      return { projectChoices: 5, radioSelection: true, querySelection: true, fbclid: true };
    });
    await check(size.name + ": Free concept page has readable contrast", async () => {
      await page.goto(base + "/bezplatna-koncepcja-strony?fbclid=qa-contrast", {
        waitUntil: "networkidle", timeout: 45000,
      });
      const colors = await page.evaluate(() => {
        const parse = value => {
          const values = (value?.match(/[0-9.]+/g) ?? []).map(Number);
          return values.length >= 3 ? [values[0], values[1], values[2], values[3] ?? 1] : null;
        };
        const blend = (base, overlay) => overlay.map((channel, index) =>
          index < 3 ? channel * overlay[3] + base[index] * (1 - overlay[3]) : 1);
        const rgbBackground = element => {
          let background = [255, 255, 255, 1];
          const chain = [];
          for (let node = element; node; node = node.parentElement) chain.unshift(node);
          for (const node of chain) {
            const rgba = parse(getComputedStyle(node).backgroundColor);
            if (rgba) background = blend(background, rgba);
          }
          return background.slice(0, 3);
        };
        const channels = color => color.slice(0, 3).map(value => {
          const v = value / 255;
          return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
        });
        const luminance = color => {
          const [r, g, b] = channels(color);
          return .2126 * r + .7152 * g + .0722 * b;
        };
        const get = selector => {
          const element = document.querySelector(selector);
          if (!element) return null;
          const foreground = parse(getComputedStyle(element).color);
          if (!foreground) return null;
          const background = rgbBackground(element);
          const a = luminance(foreground);
          const b = luminance(background);
          return {
            foreground: getComputedStyle(element).color,
            background: background.map(Math.round).join(", "),
            ratio: Number(((Math.max(a,b) + .05) / (Math.min(a,b) + .05)).toFixed(2)),
          };
        };
        return {
          heroTitle: get(".zm-concept-hero h1"),
          heroLead: get(".zm-concept-hero .zm-concept-lead"),
          stepTitle: get(".zm-concept-scope li h3"),
          stepBody: get(".zm-concept-scope li p"),
          galleryTitle: get(".zm-concept-gallery .zv5-gallery-intro h2"),
          galleryLead: get(".zm-concept-gallery .zv5-gallery-intro>p"),
          scopeTitle: get(".zm-concept-scope h2"),
          requestTitle: get(".zm-concept-request h2"),
          formField: get('form.zm-concept-form input[name="email"]'),
          faqTitle: get(".zm-concept-faq h2"),
        };
      });
      for (const [field, color] of Object.entries(colors)) {
        assert.ok(color, field + " is missing");
        const largeHeading = /Title$/.test(field);
        assert.ok(color.ratio >= (largeHeading ? 3 : 4.5),
          field + " has insufficient contrast " + color.ratio + ": "
            + color.foreground + " against " + color.background);
      }
      return colors;
    });
    if (["desktop", "laptop"].includes(size.name)) {
      await check(size.name + ": Opening to benefits section spacing", async () => {
        await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 45000 });
        const gap = await page.evaluate(() => {
          const opening = document.querySelector(".zmh-opening");
          const heading = document.querySelector("#dlaczego .zc-kicker");
          if (!opening || !heading) return null;
          return Math.round(heading.getBoundingClientRect().top - opening.getBoundingClientRect().bottom);
        });
        assert.ok(Number.isFinite(gap), "Homepage opening or benefits heading missing");
        assert.ok(gap >= -10 && gap <= 300, "Oversized blank seam between the opening and benefits section: " + gap + "px");
        return { distancePx: gap };
      });
    }
    if (["desktop", "mobile", "compact"].includes(size.name)) {
      await check(size.name + ": Homepage sections, stream and showcase", async () => {
        const response = await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 45000 });
        assert.ok(response?.ok(), "Home did not load");
        await page.locator(".zc-showcase li button").first().waitFor({ state: "visible", timeout: 20000 });
        const info = await page.evaluate(() => {
          const parts = [".zmh-opening", ".zc-facts", "#dlaczego", "#oferta", ".zc-showcase", ".zc-steps", ".zc-packages", ".zc-included", ".zc-about", ".zc-form"];
          return {
            missing: parts.filter(selector => !(document.querySelector(selector)?.getBoundingClientRect().width > 0)),
            openingVideos: document.querySelectorAll(".zmh-opening video").length,
            videos: document.querySelectorAll("main video").length,
            projects: document.querySelectorAll(".zc-showcase li button").length,
            packages: document.querySelectorAll(".zc-packages article").length,
            viewport: innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
          };
        });
        assert.deepEqual(info.missing, [], "A homepage section is missing or hidden");
        assert.equal(info.openingVideos, 1, "Stream film must remain in opening");
        assert.equal(info.videos, 1, "Stream must not repeat below opening");
        assert.equal(info.projects, 6, "Six showcase projects must remain");
        assert.equal(info.packages, 4, "Four packages must remain");
        assert.ok(info.scrollWidth <= info.viewport + 8,
          "Horizontal overflow: " + info.scrollWidth + " / " + info.viewport);
        const barber = page.locator(".zc-showcase li button", { hasText: "Barber" });
        await barber.click();
        assert.equal(await barber.getAttribute("aria-pressed"), "true");
        assert.match(await page.locator(".zc-showcase h3").innerText(), /KORDON/);
        return info;
      });
    }
    if (["desktop", "mobile", "compact"].includes(size.name)) {
      await check(size.name + ": Blog shares public layout with Offer", async () => {
        const blogResponse = await page.goto(base + "/poradnik", { waitUntil: "networkidle", timeout: 45000 });
        assert.ok(blogResponse?.ok(), "Blog did not load");
        const blog = await page.evaluate(() => {
          const main = document.querySelector("main.zm-blog-page");
          const hero = main?.querySelector(":scope > .page-hero.shell");
          const cards = [...(main?.querySelectorAll(".zm-blog-results > a") ?? [])];
          const grid = main?.querySelector(".zm-blog-results");
          const first = cards[0];
          const byline = main?.querySelector(".zm-blog-byline");
          return {
            hasHero: !!hero,
            heroWidth: hero?.getBoundingClientRect().width ?? 0,
            backgroundImage: main ? getComputedStyle(main).backgroundImage : "",
            overlayContent: main ? getComputedStyle(main, "::before").content : "",
            headerCount: document.querySelectorAll(".zm-header").length,
            footerCount: document.querySelectorAll(".zm-footer").length,
            cards: cards.length,
            columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : 0,
            cardBackgroundImage: first ? getComputedStyle(first).backgroundImage : "",
            cardMinHeight: first ? parseFloat(getComputedStyle(first).minHeight) : -1,
            author: byline?.textContent?.includes("Łukasz Staniewicz") ?? false,
            documentWidth: document.documentElement.scrollWidth,
            viewportWidth: window.innerWidth,
          };
        });
        assert.equal(blog.hasHero, true, "Blog missing shared hero");
        assert.ok(blog.backgroundImage.includes("forest-continuous.webp"), "Blog lost the shared forest backdrop");
        assert.ok(["none", "normal"].includes(blog.overlayContent), "Blog still has a separate full-page dark overlay");
        assert.equal(blog.headerCount, 1, "Blog missing shared header");
        assert.equal(blog.footerCount, 1, "Blog missing shared footer");
        assert.equal(blog.author, true, "Blog author byline missing");
        assert.ok(blog.cards >= 6, "Blog cards disappeared");
        assert.equal(blog.columns, size.name === "desktop" ? 2 : 1, "Blog card columns");
        assert.equal(blog.cardBackgroundImage, "none", "Blog still uses an isolated photographic card theme");
        assert.ok(blog.cardMinHeight <= 350, "Blog cards still force the oversized former layout");
        assert.ok(blog.documentWidth <= blog.viewportWidth + 8, "Blog overflows the viewport");
        const firstBlogCard = page.locator(".zm-blog-results > a").first();
        const beforeHover = await firstBlogCard.evaluate(el => getComputedStyle(el).backgroundColor);
        await firstBlogCard.hover();
        const afterHover = await firstBlogCard.evaluate(el => getComputedStyle(el).backgroundColor);
        assert.equal(afterHover, beforeHover, "Blog cards must not become more matte on hover");

        const offerResponse = await page.goto(base + "/oferta", { waitUntil: "domcontentloaded", timeout: 45000 });
        assert.ok(offerResponse?.ok(), "Offer did not load");
        const offerWidth = await page.locator("main.zm-public > .page-hero.shell").evaluate(el => el.getBoundingClientRect().width);
        assert.ok(Math.abs(offerWidth - blog.heroWidth) < 3,
          "Blog and Offer hero container widths differ: " + blog.heroWidth + " vs " + offerWidth);
        const articleResponse = await page.goto(base + "/poradnik/ile-kosztuje-strona-dla-malej-firmy", { waitUntil: "domcontentloaded", timeout: 45000 });
        assert.ok(articleResponse?.ok(), "Guide article did not load");
        const articlePage = await page.evaluate(() => {
          const main = document.querySelector("main.zm-public.guide-page");
          const wrapper = main?.querySelector(":scope > article");
          const style = wrapper ? getComputedStyle(wrapper) : null;
          return {
            backgroundImage: main ? getComputedStyle(main).backgroundImage : "",
            paddingLeft: style ? parseFloat(style.paddingLeft) : -1,
            wrapperBackgroundColor: style?.backgroundColor ?? "",
          };
        });
        assert.ok(articlePage.backgroundImage.includes("forest-continuous.webp"), "Guide article lost the shared forest backdrop");
        assert.equal(articlePage.paddingLeft, 0, "Semantic article wrapper still has card padding");
        assert.equal(articlePage.wrapperBackgroundColor, "rgba(0, 0, 0, 0)", "Semantic article wrapper still has a solid card background");
        return { blogCards: blog.cards, columns: blog.columns, sharedHeroWidth: Math.round(blog.heroWidth), guideLayout: "forest" };
      });
    }
    if (["desktop", "mobile"].includes(size.name)) {
      await check(size.name + ": all eight blog articles share readable public layouts", async () => {
        const articleSlugs = [
          "co-powinna-miec-strona-firmy-uslugowej",
          "dlaczego-strona-firmy-nie-przynosi-zapytan",
          "ile-kosztuje-projekt-gazetki",
          "ile-kosztuje-strona-dla-malej-firmy",
          "jak-przygotowac-pdf-do-druku",
          "jak-uporzadkowac-zapytania-klientow",
          "strona-internetowa-dla-salonu-beauty-co-powinna-zawierac",
          "strona-internetowa-dla-warsztatu-co-powinna-zawierac",
        ];
        const pages = [];
        for (const [index, slug] of articleSlugs.entries()) {
          const response = await page.goto(base + "/poradnik/" + slug, { waitUntil: "domcontentloaded", timeout: 45000 });
          assert.ok(response?.ok(), slug + ": article HTTP error");
          const appearance = await page.evaluate(() => {
            const main = document.querySelector("main.zm-public.guide-page:not(.zm-blog-page)");
            const hero = main?.querySelector(":scope > article > .page-hero.shell");
            const title = hero?.querySelector("h1");
            const legacyBand = main?.querySelector(":scope > article > section.mini-shop-section");
            const faqFrame = main?.querySelector(".faq-list details, .guide-faq details");
            const sections = main ? [...main.querySelectorAll("section, aside, .zm-guide-highlights > div")] : [];
            const tooLight = [];
            for (const section of sections) {
              const styles = getComputedStyle(section);
              const match = styles.backgroundColor.match(/rgba?\(([^)]+)\)/);
              if (!match) continue;
              const channels = (match[1].match(/[\d.]+/g) || []).map(Number);
              const alpha = channels.length > 3 ? channels[3] : 1;
              const luminance = (channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722) / 255;
              if (alpha >= .8 && luminance >= .6) {
                tooLight.push({ tag: section.tagName, className: section.className, background: styles.backgroundColor });
              }
            }
            return {
              heroWidth: hero?.getBoundingClientRect().width || 0,
              hasTitle: !!title?.textContent?.trim(),
              backgroundImage: main ? getComputedStyle(main).backgroundImage : "",
              horizontalOverflow: document.documentElement.scrollWidth - window.innerWidth,
              lightSections: tooLight.slice(0, 8),
              legacyBandBackground: legacyBand ? getComputedStyle(legacyBand).backgroundColor : null,
              faqInsetLeft: faqFrame ? parseFloat(getComputedStyle(faqFrame).paddingLeft) : null,
            };
          });
          assert.equal(appearance.hasTitle, true, slug + ": missing article header");
          assert.ok(appearance.backgroundImage.includes("forest-continuous.webp"), slug + ": lost the shared forest backdrop");
          assert.deepEqual(appearance.lightSections, [], slug + ": light sections behind white text");
          assert.ok(appearance.horizontalOverflow <= 8, slug + ": horizontal overflow");
          assert.ok(appearance.heroWidth > 260, slug + ": unexpected article column width");
          if ([2, 4, 5].includes(index)) {
            const channels = (appearance.legacyBandBackground?.match(/[0-9.]+/g) || []).map(Number);
            assert.ok(channels.length >= 3, slug + ": missing legacy band background");
            const luminance = (channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722) / 255;
            assert.ok(luminance < .2, slug + ": unreadable light lime band " + appearance.legacyBandBackground);
          }
          if (appearance.faqInsetLeft !== null) {
            assert.ok(appearance.faqInsetLeft >= 20, slug + ": FAQ text touches left frame");
          }
          if (index === 0) {
            const guideCard = page.locator(".guide-reasons li").first();
            const cardBefore = await guideCard.evaluate(el => getComputedStyle(el).backgroundColor);
            await guideCard.hover();
            const cardAfter = await guideCard.evaluate(el => getComputedStyle(el).backgroundColor);
            assert.equal(cardAfter, cardBefore, slug + ": guide card still gets a matte overlay on hover");
          }
          pages.push(slug);
          if ([2, 3, 4].includes(index)) {
            const filename = dir + "/" + size.name + "-guide-" + slug + ".png";
            await page.screenshot({ path: filename, fullPage: true, animations: "disabled", timeout: 45000 });
            result.screenshots.push(filename);
          }
        }
        assert.equal(pages.length, 8, "Not all eight article routes were checked");
        return { articles: pages.length, verified: pages };
      });
    }
    if (["desktop", "mobile"].includes(size.name)) {
      await check(size.name + ": ZM Studio layout previews", async () => {
        await page.goto(base + "/projektuj-strone", { waitUntil: "networkidle", timeout: 45000 });
        const preview = page.locator(".zm-creator-preview-frame");
        const layoutVariants = [
          ["classic", "Klasyczny firmowy"],
          ["editorial", "Editorial premium"],
          ["minimal", "Minimal & elegancja"],
          ["showcase", "Galeria i realizacje"],
          ["contact", "Lokalny kontakt"],
          ["atelier", "Atelier asymetryczne"],
          ["catalog", "Katalog ofertowy"],
        ];
        for (const [id, title] of layoutVariants) {
          const choice = page.locator(".zm-creator-layout-grid button").filter({ hasText: title });
          await choice.click();
          assert.equal(await choice.getAttribute("aria-pressed"), "true", "Layout not selected: " + title);
          assert.equal(await preview.locator(".zm-demo-layout-" + id).count(), 1, "Layout class missing: " + title);
          const destination = dir + "/" + size.name + "-layout-" + id + ".png";
          await preview.screenshot({ path: destination, animations: "disabled", timeout: 45000 });
          result.screenshots.push(destination);
        }
        return { layouts: layoutVariants.length, screenshots: layoutVariants.length };
      });
    }
    await check(size.name + ": homepage service cards and mockup links", async () => {
      const response = await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 45000 });
      assert.ok(response?.ok());
      const services = page.locator(".zc-services a");
      assert.equal(await services.count(), 3, "Missing homepage services");
      for (const href of ["/oferta#pakiety", "/modernizacja-strony", "/dtp"]) {
        assert.equal(await page.locator('.zc-services a[href="' + href + '"]').count(), 1, "Missing service link: " + href);
      }
      assert.ok(await page.locator('#przyklady a[href="/portfolio"]').count(), "Missing portfolio link");
      await page.locator('.zmh-hero a[href="#makieta"]').click();
      await page.waitForURL("**/#makieta");
      assert.ok(await page.locator("#makieta form").isVisible(), "Mockup form did not open");
      return { services: 3, mockupCta: true };
    });
    if (size.name === "desktop") {
      await check("Desktop: Oferta opens and closes with Escape", async () => {
        await page.goto(base + "/", { waitUntil: "networkidle" });
        const menu = page.locator(".zm-offer-menu");
        await menu.locator("summary").click();
        assert.equal(await menu.evaluate(el => el.open), true);
        assert.equal(await menu.getByRole("link", { name: /Zaprojektuj własną stronę/ }).isVisible(), true);
        await page.keyboard.press("Escape");
        assert.equal(await menu.evaluate(el => el.open), false);
      });
      await check("Desktop: ZM Studio changes real page layout and package scope", async () => {
        await page.goto(base + "/projektuj-strone", { waitUntil: "domcontentloaded" });
        const btn = page.locator(".zm-creator-layout-grid button").filter({ hasText: "Editorial premium" });
        await btn.click();
        assert.equal(await btn.getAttribute("aria-pressed"), "true");
        assert.ok(await page.locator(".zm-demo-layout-editorial").count());
        await page.getByLabel("Zakres wykonania").selectOption("wizytowka");
        assert.ok(await page.getByText(/Wizytówka: 3 sekcje na materiałach klienta/).isVisible());
        await page.getByLabel("Kolorystyka, niezależna od układu").selectOption("stone");
        assert.equal(await page.locator(".zm-demo-layout-editorial").count(), 1);
      });
      await check("Desktop: DTP wizard changes steps and quote is displayed", async () => {
        await page.goto(base + "/dtp", { waitUntil: "networkidle", timeout: 45000 });
        await page.locator('.zm-dtp-builder[data-ready="true"]').waitFor({ state: "visible", timeout: 15000 });
        const steps = page.locator(".zm-dtp-stepper button");
        assert.equal(await steps.count(), 4);
        const waitForWizardStep = async (expected) => {
          try {
            await page.waitForFunction((value) =>
              [...document.querySelectorAll(".zm-dtp-wizard-grid .zm-total-fields .section-no")]
                .some(el => el.textContent?.replace(/\s+/g, " ").includes(value)),
              expected, { timeout: 6500 });
          } catch {
            const debug = await page.evaluate(() => {
              const buttons = [...document.querySelectorAll(".zm-dtp-stepper button")];
              return {
                displayedStep: [...document.querySelectorAll(".zm-dtp-wizard-grid .zm-total-fields .section-no")].map(el => el.textContent?.trim()),
                fieldCount: document.querySelectorAll(".zm-total-fields").length,
                buttons: buttons.map(el => ({
                  text: el.textContent?.trim(),
                  active: el.getAttribute("aria-current"),
                  className: el.className,
                  reactHandlers: Object.keys(el).filter(k => k.startsWith("__reactProps$")).length,
                })),
              };
            });
            result.warnings.push({ route: "/dtp", issue: "Wizard step transition", expected, debug });
            await page.screenshot({ path: dir + "/dtp-step-transition-debug.png", fullPage: false });
            throw new Error("DTP step did not reach " + expected + "; DOM diagnostic: " + JSON.stringify(debug));
          }
        };
        await steps.nth(1).click();
        await waitForWizardStep("KROK 2 Z 4");
        await steps.nth(3).click();
        await waitForWizardStep("KROK 4 Z 4");
        assert.ok((await page.locator(".zm-dtp-summary").innerText()).includes("zł"));
      });
      await check("Desktop: package and extras update the cost calculator", async () => {
        await page.goto(base + "/oferta", { waitUntil: "networkidle", timeout: 45000 });
        const total = page.locator(".zm-total-results .zm-cost-total strong");
        const price = text => Number(text.replace(/[^\d]/g, ""));
        await page.locator("#zm-cost-site").selectOption("wizytowka");
        const base899 = price(await total.innerText());
        assert.equal(base899, 899);
        await page.locator(".zm-cost-extras").nth(1).locator('input[type="checkbox"]').first().check();
        assert.ok(price(await total.innerText()) > base899, "Extra did not change the price");
        await page.locator(".zm-cost-extras").first().locator('input[type="checkbox"]').check();
        assert.match(await page.locator(".zm-total-results").innerText(), /od 79 zł netto/);
      });
      await check("Desktop: Blog search filters articles without page reload", async () => {
        await page.goto(base + "/poradnik", { waitUntil: "networkidle", timeout: 45000 });
        const cards = page.locator(".zm-blog-results > a");
        const before = await cards.count();
        assert.ok(before >= 4);
        await page.locator("#zm-blog-search").fill("gazetka");
        await page.waitForFunction(initial => {
          const count = document.querySelectorAll(".zm-blog-results > a").length;
          return count > 0 && count < initial;
        }, before, { timeout: 8000 });
        const after = await cards.count();
        assert.ok(after > 0 && after < before, "Search did not narrow entries: " + before + " to " + after);
        await page.locator("#zm-blog-search").fill("koszt strony");
        await page.waitForFunction(() =>
          [...document.querySelectorAll(".zm-blog-results > a")].some(card =>
            card.textContent?.toLocaleLowerCase("pl-PL").includes("strona")), null, { timeout: 8000 });
        assert.ok((await cards.count()) > 0, "Multiword query returned no articles");
      });
      await check("Desktop: web quote transfers privately into contact message; no submission", async () => {
        await page.goto(base + "/oferta", { waitUntil: "domcontentloaded" });
        await page.locator(".zm-total-results a").filter({ hasText: "Wyślij zapytanie" }).first().click();
        await page.waitForURL(/\/kontakt\?pakiet=/);
        const message = page.locator("textarea[name=message]");
        await message.waitFor({ state: "visible" });
        await page.waitForFunction(() => document.querySelector("textarea[name=message]")?.value.includes("Kwota jednorazowa: od"));
        assert.ok((await message.inputValue()).includes("Kwota jednorazowa: od"));
      });
      await check("Desktop: article FAQ accordion opens readable answer", async () => {
        await page.goto(base + "/poradnik/ile-kosztuje-projekt-gazetki", { waitUntil: "domcontentloaded" });
        const item = page.locator(".faq-list details").nth(1);
        await item.locator("summary").click();
        assert.equal(await item.evaluate(el => el.open), true);
        assert.ok((await item.locator("p").innerText()).length > 20);
        const px = await item.locator("p").evaluate(el => parseFloat(getComputedStyle(el).fontSize));
        assert.ok(px >= 16, "FAQ body text less than 16px: " + px);
      });
    } else {
      await check("Mobile: menu is reachable and has the Studio shortcut", async () => {
        await page.goto(base + "/", { waitUntil: "domcontentloaded" });
        const menu = page.locator(".zm-mobile-menu");
        await menu.locator("summary").click();
        assert.equal(await menu.evaluate(el => el.open), true);
        assert.ok(await menu.getByRole("link", { name: /ZM Studio/ }).count());
        await page.keyboard.press("Escape");
        assert.equal(await menu.evaluate(el => el.open), false);
      });
    }
    if (["desktop", "mobile"].includes(size.name)) {
      await check(size.name + ": portfolio cards remain visible during scrolling and filtering", async () => {
        const response = await page.goto(base + "/portfolio", { waitUntil: "domcontentloaded", timeout: 45000 });
        assert.ok(response?.ok(), "Portfolio is unavailable");
        const cards = page.locator(".zmp-project-card");
        await cards.first().waitFor({ state: "attached", timeout: 15000 });
        const mainGalleryCount = await cards.count();
        assert.ok(mainGalleryCount >= 40, "The main gallery should still show website and app projects");
        assert.equal(await cards.locator('a[href^="/portfolio/excel-"]').count(), 0,
          "Standalone Excel workbooks must not appear in the default gallery");
        assert.equal(await page.locator(".zmp-excel-spotlight button").count(), 1,
          "The Excel catalog must remain reachable from the main gallery");
        const featuredTitles = await cards.locator("h3").allTextContents();
        const topTitles = featuredTitles.slice(0, 8).map(title => title.trim());
        for (const title of ["KORDON Barber Studio", "BEATA Beauty Atelier"]) {
          assert.ok(topTitles.includes(title), title + " should be high in the gallery");
        }
        const opacityBefore = await cards.evaluateAll(elements =>
          elements.every(element => getComputedStyle(element).opacity === "1"));
        assert.ok(opacityBefore, "Cards must be visible even before scrolling or running reveal JS");

        await cards.last().scrollIntoViewIfNeeded({ timeout: 15000 });
        const opacityAfter = await cards.evaluateAll(elements =>
          elements.every(element => getComputedStyle(element).opacity === "1"));
        assert.ok(opacityAfter, "All cards must remain visible after scrolling");
        const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 8);
        assert.ok(noOverflow, "Portfolio overflows the viewport");

        await page.locator(".zmp-excel-spotlight button").click();
        await page.waitForFunction(() => document.querySelectorAll(".zmp-project-card").length === 12);
        assert.equal(await cards.count(), 12, "The Excel shortcut must reveal all 12 workbooks");
        const filteredVisible = await cards.evaluateAll(elements =>
          elements.every(element => getComputedStyle(element).opacity === "1"));
        assert.ok(filteredVisible, "Filtered cards must appear immediately, without scroll reveal");
        assert.equal(await cards.locator('.zmp-project-photo[href^="/portfolio/excel-"]').count(), 12,
          "All twelve Excel entries should link to their preserved detail pages");
        return { mainGalleryCount, filteredExcelCount: 12, immediateVisibility: true };
      });
    }

    await check(size.name + ": portfolio links projects to workbooks in both directions", async () => {
      for (const [site, workbook] of [
        ["phu-marecki", "excel-hurtownia"],
        ["printflow", "excel-printflow"],
        ["transportflow", "excel-transportflow"],
      ]) {
        const response = await page.goto(base + "/portfolio/" + site, { waitUntil: "domcontentloaded", timeout: 45000 });
        assert.ok(response?.ok(), "Project not available: " + site);
        const section = page.locator(".zmp-workflow");
        await section.waitFor({ state: "attached", timeout: 12000 });
        assert.equal(await section.locator('a[href="/portfolio/' + workbook + '"]').count(), 1,
          "Missing workbook link for " + site);
        const downloads = page.locator(".zmp-related-workbooks");
        await downloads.waitFor({ state: "attached", timeout: 12000 });
        assert.ok(await downloads.locator('a[href^="/pliki/"][download]').count(),
          "Project should expose a real downloadable XLSX: " + site);
        assert.ok(await section.getByText(/nie wymieniają automatycznie danych/).count(),
          "Missing information about separate demo systems");

        const bookResponse = await page.goto(base + "/portfolio/" + workbook, { waitUntil: "domcontentloaded", timeout: 45000 });
        assert.ok(bookResponse?.ok(), "Workbook detail missing: " + workbook);
        assert.ok(await page.locator('.zmp-workflow a[href="/portfolio/' + site + '"]').count(),
          "Missing reverse link from " + workbook + " to " + site);
      }
      const response = await page.goto(base + "/projekty-flow", { waitUntil: "domcontentloaded", timeout: 45000 });
      assert.ok(response?.ok(), "Flow projects page unavailable");
      for (const slug of ["excel-printflow", "excel-transportflow", "excel-warsztat", "excel-dashboard", "excel-wycena", "excel-crm"]) {
        assert.ok(await page.locator('a[href="/portfolio/' + slug + '"]').count(),
          "Flow projects page does not link to " + slug);
      }
      const fit = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 8);
      assert.ok(fit, "Flow projects page overflows the viewport");
      return { samplePairs: 3, workbooks: 6, reciprocal: true };
    });

    await check(size.name + ": quality standards pages, links and layout", async () => {
      const response = await page.goto(base + "/standardy-jakosci", { waitUntil: "domcontentloaded", timeout: 45000 });
      assert.ok(response?.ok(), "The quality standards hub is not reachable");
      await page.locator("main.zm-public.qa-page").waitFor({ state: "visible", timeout: 12000 });
      assert.ok(await page.getByRole("heading", { name: /Jakość, którą można/i }).count());
      const pdfLinks = page.locator('a[href^="/downloads/"][href$=".pdf"]');
      assert.ok(await pdfLinks.count() >= 2, "Both public PDF downloads must be listed");
      const nav = page.locator(".qa-local-nav");
      assert.ok(await nav.getByRole("link", { name: /Standard WWW/i }).count());
      assert.ok(await nav.getByRole("link", { name: /Standard DTP/i }).count());
      const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2);
      assert.ok(noOverflow, "Quality hub has horizontal overflow at " + size.width + "px");
      if (size.name === "desktop") {
        assert.ok(await page.locator('.zm-footer a[href="/standardy-jakosci"]').count());
      } else {
        const mobile = page.locator(".zm-mobile-menu");
        await mobile.locator("summary").click();
        assert.ok(await mobile.locator('a[href="/standardy-jakosci"]').count());
        await page.keyboard.press("Escape");
      }
    });
    await check(size.name + ": contact brief always uses server submission", async () => {
      const response = await page.goto(base + "/kontakt", { waitUntil: "domcontentloaded", timeout: 45000 });
      assert.ok(response?.ok(), "Contact page did not load");
      const form = page.locator('form[data-analytics-form="brief"]');
      await form.waitFor({ state: "visible", timeout: 12000 });
      assert.equal(await form.getAttribute("action"), "/api/inquiries");
      assert.doesNotMatch(await form.innerText(), /otworzy się program pocztowy/);
      assert.ok(await form.getByRole("button", { name: /Wyślij zgłoszenie/ }).count());
      await form.locator('input[name="name"]').fill("Przykładowa osoba QA");
      await form.locator('input[name="email"]').fill("not-an-email");
      await form.locator('textarea[name="message"]').fill("Proszę o informację o stworzeniu strony firmowej.");
      await form.locator('select[name="projectType"]').selectOption({ label: "Strona WWW szyta na miarę" });
      await form.locator('input[name="consent"]').check();
      assert.equal(await form.locator('input[name="email"]').evaluate(el => el.validity.typeMismatch), true);
      // Never submit a valid form in public monitoring: it would create a real lead and email.
    });
    await check(size.name + ": JS asset failures recover after a fresh navigation", async () => {
      if (!failedJsChunks.length) return { missingChunks: 0 };
      const firstCount = failedJsChunks.length;
      const response = await page.goto(base + "/dtp", { waitUntil: "networkidle", timeout: 45000 });
      assert.ok(response?.ok(), "Cannot reload after a chunk error");
      await page.locator("main").first().waitFor({ state: "visible", timeout: 15000 });
      await page.waitForTimeout(500);
      assert.equal(failedJsChunks.length, firstCount, "Missing JS chunk persists after a full reload: " + JSON.stringify(failedJsChunks.slice(-4)));
      return { missingChunksOnOldNavigation: firstCount, recovered: true };
    });
    await check(size.name + ": no analytics requests without consent", async () => {
      assert.equal(await page.evaluate(() => localStorage.getItem("zm_analytics_consent")), "denied");
      assert.deepEqual(analyticsRequestsWithoutConsent, [], "Google analytics loaded before consent");
    });
    await context.close();
  }
} finally {
  await browser.close();
  writeFileSync(dir + "/report.json", JSON.stringify(result, null, 2));
}
const failed = result.checks.filter(item => item.status === "fail");
process.stdout.write("Browser QA: " + (result.checks.length - failed.length) + "/" + result.checks.length + " checks passed; " + result.warnings.length + " unexpected warnings; " + result.assetFailures.length + " failed first-party assets; " + result.privacyProtections.blockedCloudflareAnalytics + " privacy beacons blocked by CSP.\n");
if (result.assetFailures.length) {
  process.stdout.write("Failed first-party assets: " + JSON.stringify(result.assetFailures.slice(0, 15)) + "\n");
}
if (failed.length) process.exitCode = 1;
