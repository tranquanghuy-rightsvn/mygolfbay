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
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const list = (a: string[]) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
/** One or two plain sentences on what a changed tick box or net/screen choice did to the results. */
export function changeNote(before: Room, after: Room): string {
  const A = plan(before), B = plan(after), was = new Map(A.map((o) => [o.monitor.id, o])), out: string[] = [];
  const name = (o: Option) => o.monitor.name, both = B.filter((o) => o.fits && was.get(o.monitor.id)?.fits), top = both[0];
  const diff = top ? top.total - was.get(top.monitor.id)!.total : 0;
  if (before.gspro !== after.gspro && top) {
    const old = was.get(top.monitor.id)!, extra = (after.gspro ? top.items.filter((i) => !old.items.some((x) => x.id === i.id)) : []).map((i) => (i.id === 'pc' ? 'a gaming PC' : i.id === 'gspro' ? 'the GSPro license' : 'the paid plan'));
    out.push(after.gspro ? (diff > 0 ? `GSPro adds ${money(diff)} to the ${name(top)} setup${extra.length ? `: ${list(extra)}` : ''}.` : `GSPro adds no cost to the ${name(top)} setup.`) : `Without GSPro, the ${name(top)} setup costs ${money(-diff)} less.`);
  }
  if (before.hasPc !== after.hasPc && both.length) {
    const n = both.filter((o) => o.total !== was.get(o.monitor.id)!.total).length, each = n === 1 ? '1 setup that needs' : `${n} setups that need`;
    out.push(!n ? 'No price changes. None of the setups that fit needs a PC unless you add GSPro courses.' : after.hasPc ? `Your own PC saves ${money(parts.pc.price)} on ${each} one.` : `Buying a PC adds ${money(parts.pc.price)} to ${each} one.`);
  }
  if (before.outdoor !== after.outdoor) {
    const only = monitors.filter((m) => m.indoorOnly).map((m) => m.name);
    out.push(after.outdoor ? `This leaves out ${list(only)}, which are for indoor use.` : `${list(only)} are back in the list.`);
  }
  if (before.setup !== after.setup && top) out.push(`With a ${after.setup === 'net' ? 'net' : 'screen and projector'}, the ${name(top)} setup costs ${money(Math.abs(diff))} ${diff < 0 ? 'less' : 'more'}.`);
  const inside = (o?: Option) => !!o?.fits && o.inBudget, gone = B.filter((o) => !o.fits && was.get(o.monitor.id)?.fits), over = both.filter((o) => !o.inBudget && was.get(o.monitor.id)!.inBudget), now = B.filter((o) => inside(o) && was.has(o.monitor.id) && !inside(was.get(o.monitor.id)));
  if (gone.length) out.push(`No longer an option: ${list(gone.map(name))}.`);
  if (over.length) out.push(`Now over budget: ${list(over.map(name))}.`);
  if (now.length) out.push(`Now within budget: ${list(now.map(name))}.`);
  if (!A.some((o) => o.fits) && !B.some((o) => o.fits)) return 'Your room size is the limit here, so this choice does not add a setup.';
  return out.join(' ');
}
