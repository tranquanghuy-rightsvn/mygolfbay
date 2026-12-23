// Picks image widths. Nothing is ever upscaled; a small source gets smaller steps up to its own size.
type Src = { width: number; height: number };
export const steps = (max: number, want: number[]) => {
  const top = Math.min(Math.floor(max), Math.max(...want)), list = want.map(Math.round).filter((w) => w < top * 0.95);
  return [...list, top].sort((a, b) => a - b);
};
/** Crop to a frame ratio, so no hidden pixels are downloaded. */
export const frame = (src: Src, ratio: number, want: number[]) => {
  const widths = steps(Math.min(src.width, src.height * ratio), want), width = widths.at(-1)!;
  return { width, height: Math.round(width / ratio), widths, fit: 'cover' as const };
};
/** Whole product inside a box of w x h CSS pixels: the width it takes there, and files for 1x, 2x and 3x screens. */
export const inside = (src: Src, w: number, h: number) => {
  const css = Math.ceil(Math.min(w, (h * src.width) / src.height));
  return { css, widths: steps(src.width, [css, css * 2, css * 3]) };
};
