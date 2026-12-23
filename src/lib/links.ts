import { AMAZON_TAG } from '../data/config.ts';
import { monitors, parts } from '../data/products.ts';
/** Buying links for a product id. Every store link on the site goes through here. */
export function links(id: string) {
  const p = monitors.find((m) => m.id === id) ?? parts[id];
  if (!p) throw new Error('Unknown product ' + id);
  const amazon = p.asin ? `https://www.amazon.com/dp/${p.asin}${AMAZON_TAG ? '?tag=' + AMAZON_TAG : ''}` : p.amazon ? `https://www.amazon.com/s?k=${encodeURIComponent(p.amazon)}${AMAZON_TAG ? '&tag=' + AMAZON_TAG : ''}` : '';
  return { amazon, url: p.url, best: amazon || p.url, host: new URL(p.url).hostname.replace(/^www\./, '') };
}
