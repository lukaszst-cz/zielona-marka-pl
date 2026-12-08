import test from "node:test";
import assert from "node:assert/strict";
import { turnstileEnabled, verifyTurnstile } from "../app/turnstile.mjs";

const env = { TURNSTILE_SECRET_KEY: "secret", TURNSTILE_SITE_KEY: "site" };
const answer = (body, ok = true) => async () => ({ ok, json: async () => body });

test("bez kluczy Turnstile formularz działa jak dotąd", async () => {
  assert.equal(turnstileEnabled({}), false);
  assert.equal(await verifyTurnstile({}, ""), true);
});

test("brak tokenu przy włączonym Turnstile jest odrzucany", async () => {
  assert.equal(await verifyTurnstile(env, "", null, answer({ success: true })), false);
});

test("poprawny token przechodzi", async () => {
  assert.equal(await verifyTurnstile(env, "token", "1.2.3.4", answer({ success: true })), true);
});

test("odrzucony token i błąd sieci blokują wysyłkę", async () => {
  assert.equal(await verifyTurnstile(env, "token", null, answer({ success: false })), false);
  assert.equal(await verifyTurnstile(env, "token", null, async () => { throw new Error("offline"); }), false);
});
