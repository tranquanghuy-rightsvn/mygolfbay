// Astro's own image service, plus focal-point crops: position="50% 30%" keeps that point, the same way CSS object-position does.
import base from 'astro/assets/services/sharp'; import sharp from 'sharp';
export default {
  ...base,
  async transform(input, t, config, logger) {
    const at = /^([\d.]+)% ([\d.]+)%$/.exec(t.position ?? '');
    if (!at || !t.width || !t.height) return base.transform(input, t, config, logger);
    const { width: W, height: H } = await sharp(input).metadata(), r = t.width / t.height;
    const w = Math.min(W, Math.round(H * r)), h = Math.min(H, Math.round(W / r));
    const cut = await sharp(input).extract({ left: Math.round(((W - w) * at[1]) / 100), top: Math.round(((H - h) * at[2]) / 100), width: w, height: h }).png({ compressionLevel: 1 }).toBuffer();
    return base.transform(cut, { ...t, position: undefined, fit: 'fill' }, config, logger);
  },
};
