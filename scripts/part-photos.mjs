// Crops the accessory originals in product-photos-reference/accessories. Run: node scripts/part-photos.mjs
import sharp from 'sharp';
const R = 'product-photos-reference/accessories/', O = 'src/assets/products/';
const cut = { net: 'net-1', enc8: 'enc8-1', enc10: 'enc10-1', projector: 'gt2000hdr-3', zh450st: 'zh450st-3', th671st: 'th671st-2', ak700st: 'ak700st-1', softystrip: 'softystrip-1', softylite: 'softylite-1', softytour: 'softytour-1', fiberbuilt: 'fiberbuilt-1' };
await Promise.all(Object.entries(cut).map(async ([k, f]) => sharp(await sharp(R + f + '.img').flatten({ background: '#fff' }).trim({ threshold: 14 }).toBuffer()).webp({ quality: 88 }).toFile(O + k + '.webp')));
const crop = { left: 60, top: 0, width: 940, height: 1000 };
await Promise.all([sharp(R + 'mat-2.img').extract(crop).webp({ quality: 88 }).toFile(O + 'mat.webp'),
  ...Object.entries({ 'room-garage': 'garage-2', 'room-enc10': 'enc10-2', 'room-enc8': 'enc8-2', 'room-projector': 'ak700st-2' }).map(([k, f]) => sharp(R + f + '.img').flatten({ background: '#fff' }).webp({ quality: 88 }).toFile(O + k + '.webp'))]);
