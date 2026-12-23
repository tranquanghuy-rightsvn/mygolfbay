import sharp from 'sharp';
const t = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><text x="600" y="98" text-anchor="middle" font-family="Arial" font-weight="800" font-size="70" fill="#fff">My Golf Bay</text><text x="600" y="150" text-anchor="middle" font-family="Arial" font-size="34" fill="#d5e0da">Plan a home golf simulator that fits</text></svg>`;
await sharp('src/assets/sim-room.jpg').resize(1200, 800).extract({ left: 0, top: 60, width: 1200, height: 630 }).composite([{ input: Buffer.from(t) }]).jpeg({ quality: 80 }).toFile('public/og.jpg');
