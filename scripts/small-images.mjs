/* Phone-size copies of the big pictures, made at build time into public/assets/small/ (not in git).
 *
 * Whole picture, only fewer pixels: never cropped, never redrawn. The originals stay where they
 * are and are what the enlarged view opens. Pages offer a copy only when its file exists
 * (src/lib/small.ts), so if this step cannot run, the site simply shows the originals. */
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public/assets");
const out = path.join(root, "small");
const JOBS = [["clients", /\.jpg$/, 400], ["cases", /^card-.*\.jpg$/, 640], ["cases", /^card-.*\.jpg$/, 900, "-900"], ["cases", /^hero-.*\.jpg$/, 900]];

try {
  const { default: sharp } = await import("sharp"); // comes with Next.js
  fs.mkdirSync(out, { recursive: true });
  let n = 0, before = 0, after = 0;
  for (const [dir, match, width, tag = ""] of JOBS) {
    for (const f of fs.readdirSync(path.join(root, dir)).filter((x) => match.test(x))) {
      const src = path.join(root, dir, f), dst = path.join(out, f.replace(/\.jpg$/, `${tag}.webp`));
      if ((await sharp(src).metadata()).width < width) continue;
      await sharp(src).resize({ width }).webp({ quality: 82 }).toFile(dst);
      n++; before += fs.statSync(src).size; after += fs.statSync(dst).size;
    }
  }
  console.log(`small-images: ${n} copies, ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
} catch (e) {
  fs.rmSync(out, { recursive: true, force: true });
  console.warn("small-images skipped, the originals are used:", e.message);
}
