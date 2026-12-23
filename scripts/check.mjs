// Post-build checks: broken internal links and anchors, titles, descriptions, headings, JSON-LD, affiliate rel.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'; import { join } from 'node:path';
const D = 'html';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const files = walk(D), html = Object.fromEntries(files.map((f) => [f, readFileSync(f, 'utf8')])); const bad = [], titles = new Map();
const file = (p) => (p.endsWith('/') ? `${D}${p}index.html` : `${D}${p}`);
for (const [f, h] of Object.entries(html)) {
  const t = h.match(/<title>(.*?)<\/title>/s)?.[1] ?? '', d = h.match(/name="description" content="(.*?)"/s)?.[1] ?? '';
  if (!t || t.length > 75) bad.push(`${f}: title ${t.length} chars`); if (d.length < 25 || d.length > 165) bad.push(`${f}: description ${d.length} chars`);
  if (titles.has(t)) bad.push(`${f}: duplicate title`); titles.set(t, f);
  if ((h.match(/<h1[ >]/g) ?? []).length !== 1) bad.push(`${f}: needs exactly one h1`);
  const page = f.replace(D, '').replace('index.html', ''), canon = h.match(/rel="canonical" href="(.*?)"/)?.[1], img = h.match(/og:image" content="https:\/\/mygolfbay\.com(.*?)"/)?.[1];
  if (page === '/404.html' ? canon || !/content="noindex"/.test(h) : canon !== `https://mygolfbay.com${page}` || /noindex/.test(h)) bad.push(`${f}: canonical or robots is wrong`);
  if (!img || !existsSync(`${D}${img}`)) bad.push(`${f}: missing share image`); if (page !== '/404.html' && !/ld\+json/.test(h)) bad.push(`${f}: no structured data`);
  for (const [, j] of h.matchAll(/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(j); } catch { bad.push(`${f}: bad JSON-LD`); }
  for (const [a, u] of h.matchAll(/<a [^>]*?href="([^"]*)"[^>]*>/g)) {
    if (u.startsWith('mailto:')) { if (!/^mailto:[^@\s]+@mygolfbay\.com$/.test(u)) bad.push(`${f}: unexpected email ${u}`); continue; }
    if (u.startsWith('http')) { if (/amazon\.com/.test(u) && !/sponsored/.test(a)) bad.push(`${f}: Amazon link without rel=sponsored`); continue; }
    const [p, id] = u.split('#'), target = p ? file(p) : f;
    if (!existsSync(target)) bad.push(`${f}: broken link ${u}`); else if (id && !readFileSync(target, 'utf8').includes(`id="${id}"`)) bad.push(`${f}: missing anchor ${u}`);
  }
}
for (const x of [`${D}/llms.txt`, `${D}/sitemap-0.xml`]) for (const [, p] of readFileSync(x, 'utf8').matchAll(/https:\/\/mygolfbay\.com([^)<\s]*)/g)) if (!existsSync(file(p))) bad.push(`${x}: broken ${p}`);
console.log(`${files.length} pages checked`); if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
