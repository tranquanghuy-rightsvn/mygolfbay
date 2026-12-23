import { monitors, parts, type Monitor, type Part } from '../data/products.ts';
export type Room = { ceiling: number; width: number; depth: number; budget: number; setup: 'screen' | 'net'; gspro: boolean; hasPc: boolean; outdoor: boolean };
export type Option = { monitor: Monitor; needDepth: number; fits: boolean; why: string[]; items: { name: string; price: number; note: string; id: string }[]; total: number; yearly: number; inBudget: boolean };
export const GAP = 1; // ft between screen or net and the wall
export const FLIGHT = { net: 8, screen: 10 }; // ft, ball to net or screen
// Camera units: shortest room a retailer lists for a full simulator (13 ft), or for a compact camera unit (12 ft).
export const needDepth = (m: Monitor, setup: Room['setup']) =>
  m.place === 'behind' ? m.behindFt + FLIGHT[setup] + GAP : setup === 'screen' ? 13 : 12;
export const enclosure = (width: number): Part | null => (width >= 11.33 ? parts.enc10 : width >= 8.34 ? parts.enc8 : null);
export function plan(r: Room): Option[] {
  return monitors.filter((m) => !(r.outdoor && m.indoorOnly)).map((m) => {
    const need = needDepth(m, r.setup), why: string[] = [];
    if (r.depth < need) why.push(`Needs ${need} ft of depth. You have ${r.depth} ft.`);
    if (r.setup === 'screen' && !enclosure(r.width)) why.push('No enclosure we list fits a room this narrow. Try a net.');
    if (r.gspro && m.gspro === 'Check first') why.push('We could not confirm GSPro support. Ask the maker first.');
    const add = (p: Part) => ({ id: p.id, name: p.name, price: p.price, note: p.note });
    const items = [{ id: m.id, name: m.name, price: m.price, note: m.priceNote ?? 'Regular price' }];
    if (r.setup === 'screen') { items.push(add(enclosure(r.width) ?? parts.enc8), add(parts.projector)); } else items.push(add(parts.net));
    items.push(add(parts.mat));
    if ((r.gspro || m.pcRequired) && !r.hasPc) items.push(add(parts.pc));
    const licence = r.gspro && !m.gsproIncluded;
    if (licence) items.push(add(parts.gspro));
    const plan = r.gspro && m.gsproPlanYear ? m.gsproPlanYear : m.planYear; // the GSPro tier replaces the basic course plan
    if (plan) items.push({ id: 'plan', name: `${m.name} plan, first year`, price: plan, note: m.planNote });
    const total = Math.round(items.reduce((s, i) => s + i.price, 0));
    return { monitor: m, needDepth: need, fits: !why.length, why, items, total, yearly: plan + (licence ? parts.gspro.price : 0), inBudget: total <= r.budget };
  }).sort((a, b) => Number(b.fits) - Number(a.fits) || Number(b.inBudget) - Number(a.inBudget) || a.total - b.total);
}
export function ceilingNote(c: number): { level: 'good' | 'warn' | 'bad'; text: string } {
  if (c >= 10) return { level: 'good', text: 'Your ceiling suits most golfers, driver included.' };
  if (c >= 9) return { level: 'good', text: 'Your ceiling meets the usual 9 ft minimum. Tall golfers should test a driver swing first.' };
  if (c >= 8) return { level: 'warn', text: 'Your ceiling is under the usual 9 ft minimum. Test every club slowly. You may be limited to irons and wedges.' };
  return { level: 'bad', text: 'Your ceiling is too low for most full swings. Consider the garage or a net outdoors.' };
}
