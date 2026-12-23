import { monitors, parts, type Monitor, type Part } from '../data/products.ts';
export type Room = { ceiling: number; width: number; depth: number; budget: number; setup: 'screen' | 'net'; gspro: boolean; hasPc: boolean; outdoor: boolean };
export type Option = { monitor: Monitor; needDepth: number; fits: boolean; why: string[]; items: { name: string; price: number; note: string; id: string }[]; total: number; yearly: number; inBudget: boolean };
export const GAP = 1; // ft between screen or net and the wall
export const FLIGHT = { net: 8, screen: 10 }; // ft, ball to net or screen
// Space behind the ball for the club. Shop Indoor Golf advises at least 7 ft for a full swing. Under 4 ft we rule the room out.
export const SWING = { tight: 4, full: 7 };
export const MIN_WIDTH = 10; // ft, the narrowest room Shop Indoor Golf recommends, for its SIG8
export const FRAME_HEIGHT = 8.5; // ft, the 8 ft 4 in enclosure frames plus room to assemble them
export const needDepth = (m: Monitor, setup: Room['setup']) => GAP + FLIGHT[setup] + Math.max(SWING.tight, m.place === 'behind' ? m.behindFt : 0);
export const fullDepth = (m: Monitor, setup: Room['setup']) => GAP + FLIGHT[setup] + Math.max(SWING.full, m.place === 'behind' ? m.behindFt : 0);
export function swingNote(r: Pick<Room, 'depth' | 'setup'>): string {
  const back = Math.floor((r.depth - GAP - FLIGHT[r.setup]) * 10) / 10;
  return back >= SWING.full ? '' : back >= SWING.tight ? `This depth leaves about ${back} ft behind the ball. Plan on 7 ft for a full driver swing, so test yours first.` : 'This depth leaves too little room behind the ball to swing.';
}
export const enclosure = (width: number): Part | null => (width >= 12 ? parts.enc10 : width >= MIN_WIDTH ? parts.enc8 : null);
export function plan(r: Room): Option[] {
  return monitors.filter((m) => !(r.outdoor && m.indoorOnly)).map((m) => {
    const need = needDepth(m, r.setup), why: string[] = [];
    if (r.depth < need) why.push(`Needs ${need} ft of depth. You have ${r.depth} ft.`);
    if (r.width < MIN_WIDTH) why.push(`Under ${MIN_WIDTH} ft of width is too narrow for most full swings.`);
    if (r.ceiling < 8) why.push('Under 8 ft of height is too low for most full swings.');
    else if (r.setup === 'screen' && r.ceiling < FRAME_HEIGHT) why.push('The enclosures we list stand 8 ft 4 in tall and will not fit. Try a net.');
    if (r.gspro && m.gspro === 'Not supported') why.push('GSPro does not list it as a supported launch monitor.');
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
