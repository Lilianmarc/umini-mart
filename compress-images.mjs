// Shrinks every picture in public/images (products max 800px wide, hero max 1600px).
// Run from the folder that contains package.json:  node compress-images.mjs
import sharp from "sharp";
import fs from "fs";
import path from "path";

const root = "public/images";
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]
  );

let before = 0;
let after = 0;
for (const file of walk(root)) {
  if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
  const size = path.basename(file).toLowerCase().startsWith("hero") ? 1600 : 800;
  const old = fs.statSync(file).size;
  const buf = await sharp(file)
    .rotate()
    .resize({ width: size, height: size, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 75, mozjpeg: true })
    .toBuffer();
  // keep the smaller of the two, so a file is never made bigger
  if (buf.length < old) fs.writeFileSync(file, buf);
  before += old;
  after += Math.min(old, buf.length);
  console.log(`${file}: ${Math.round(old / 1024)} KB -> ${Math.round(Math.min(old, buf.length) / 1024)} KB`);
}
console.log(`\nDone. ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
