import fs from "fs";
import path from "path";
import dims from "@/data/imageDims.json";

/** srcset for a picture that has a phone-size copy (scripts/small-images.mjs); nothing when it has none. */
export function small(src: string, sizes: string, originalWidth?: number): { srcSet?: string; sizes?: string } {
  const name = path.basename(src);
  const w = originalWidth ?? (dims as unknown as Record<string, [number, number]>)[name]?.[0];
  const copy = `/assets/small/${name.replace(/\.jpg$/, ".webp")}`;
  if (!w || !fs.existsSync(path.join(process.cwd(), "public", copy))) return {};
  const cw = name.startsWith("hero-") ? 900 : name.startsWith("card-") ? 640 : 400;
  // Cards are 900 pixels wide at most: there the large entry is the same picture in the lighter format.
  const full = name.startsWith("card-") ? copy.replace(".webp", "-900.webp") : src;
  return { srcSet: `${copy} ${cw}w, ${full} ${w}w`, sizes };
}
