import { CONTACT_EMAIL } from '../data/config';
// Structured data shared by every page. Only facts visible on the site; no ratings, reviews or offers we do not have.
const SITE = 'https://mygolfbay.com';
export const abs = (p: string) => new URL(p, SITE).href;
export const org = { '@type': 'Organization', '@id': abs('/#organization'), name: 'My Golf Bay', url: abs('/'), ...(CONTACT_EMAIL && { email: CONTACT_EMAIL }), logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 } };
export const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('/#website'), name: 'My Golf Bay', url: abs('/'), inLanguage: 'en-US', publisher: org };
export const crumbs = (...items: [string, string][]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...items].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })) });
export const list = (name: string, path: string, items: [string, string][]) => ({ '@context': 'https://schema.org', '@type': 'CollectionPage', name, url: abs(path), inLanguage: 'en-US', isPartOf: { '@id': abs('/#website') }, mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: abs(p) })) } });
