/* Makes resized WebP copies of project images and writes
   src/v2/data/imageVariants.json, which <Picture> reads.

   Run:  node scripts/make-images.mjs
   Needs the `sharp` package (npm i -D sharp, or NODE_PATH to a copy).
   Originals are untouched; copies go next to them as name.<width>.webp. */
import { readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const ROOT = new URL("../public/", import.meta.url).pathname;
const DIRS = ["project-images"];
const WIDTHS = [640, 1280, 1920];
const manifest = {};

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(png|jpe?g)$/i.test(name)) files.push(path);
  }
}
const files = [];
DIRS.forEach((d) => walk(join(ROOT, d)));

for (const file of files) {
  const { width } = await sharp(file).metadata();
  const base = file.slice(0, -extname(file).length);
  const list = [];
  for (const w of WIDTHS) {
    if (w >= width && list.length) break;
    const target = Math.min(w, width);
    const out = `${base}.${target}.webp`;
    if (!existsSync(out)) await sharp(file).resize({ width: target }).webp({ quality: 78 }).toFile(out);
    list.push({ src: "/" + relative(ROOT, out), w: target });
  }
  manifest["/" + relative(ROOT, file)] = list;
}
writeFileSync(new URL("../src/v2/data/imageVariants.json", import.meta.url), JSON.stringify(manifest, null, 1) + "\n");
console.log(`${files.length} images, ${Object.values(manifest).flat().length} variants`);
