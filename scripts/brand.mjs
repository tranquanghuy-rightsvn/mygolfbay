// Makes the logo and favicon files from brand. Run: node scripts/brand.mjs
import sharp from 'sharp'; import { writeFileSync } from 'node:fs';
async function cut(file) { // clear near-invisible background haze, then crop to what is left
  const { data, info: { width: w, height: h } } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let l = w, t = h, r = 0, b = 0;
  for (let i = 0; i < w * h; i++) { if (data[i * 4 + 3] < 40) { data.fill(0, i * 4, i * 4 + 4); continue; }
    if (data[i * 4 + 3] < 128) continue; const x = i % w, y = (i / w) | 0; l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
  return sharp(await sharp(data, { raw: { width: w, height: h, channels: 4 } }).extract({ left: l, top: t, width: r - l + 1, height: b - t + 1 }).png().toBuffer());
}
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const logo = await cut('brand/logo-original.png'), icon = await cut('brand/favicon-original.png');
console.log(await logo.clone().resize({ height: 220 }).webp({ lossless: true }).toFile('src/assets/logo.webp'));
const png = (n) => icon.clone().resize(n, n, { fit: 'contain', background: clear }).png().toBuffer();
writeFileSync('public/favicon-96.png', await png(96));
await sharp(await png(156)).extend({ top: 12, bottom: 12, left: 12, right: 12, background: clear }).flatten({ background: '#fff' }).png().toFile('public/apple-touch-icon.png');
const imgs = await Promise.all([16, 32, 48].map(png)), head = Buffer.alloc(6 + 16 * 3); head.writeUInt16LE(1, 2); head.writeUInt16LE(3, 4);
let off = head.length; [16, 32, 48].forEach((n, i) => { const o = 6 + i * 16; head[o] = head[o + 1] = n; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(imgs[i].length, o + 8); head.writeUInt32LE(off, o + 12); off += imgs[i].length; });
writeFileSync('public/favicon.ico', Buffer.concat([head, ...imgs]));
