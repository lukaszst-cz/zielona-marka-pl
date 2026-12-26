import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const src = await readFile(path.join(root, "app", "globals.css"), "utf8");

// Strip Tailwind directive (kept in app/tailwind.css), strip CSS comments, and compact whitespace
const cleaned = src
  .replace(/@import\s+["']tailwindcss["'];?\s*/g, "")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\r?\n\s*\r?\n/g, "\n")
  .trim();

const outDir = path.join(root, "public", "styles");
await mkdir(outDir, { recursive: true });
const outFile = path.join(outDir, "zm-base.css");
await writeFile(outFile, cleaned + "\n", "utf8");
console.log(`Built public/styles/zm-base.css (${Buffer.byteLength(cleaned, "utf8")} bytes)`);
