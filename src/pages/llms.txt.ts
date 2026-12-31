import { guides } from '../data/guides'; import { monitors, parts, type Monitor } from '../data/products'; import { CHECKED, CONTACT_EMAIL } from '../data/config'; import { abs } from '../lib/schema';
import { plan, needDepth, fullDepth, FLIGHT, GAP, SWING } from '../lib/plan';
// Every figure comes from products.ts and plan.ts, so this file can never disagree with the pages.
const usd = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const g = (slug: string) => abs(`/guides/${slug}/`), end = (s: string) => s.replace(/\.$/, '');
const page: Record<string, string> = { r10: 'garmin-r10-golf-simulator', mlm2pro: 'rapsodo-mlm2pro', launchpro: 'bushnell-launch-pro', stmax: 'skytrak-golf-simulator', square: 'square-golf-vs-garmin-r10', eyeminilite: 'uneekor-eye-mini' };
const build = (setup: 'net' | 'screen') => plan({ ceiling: 10, width: 15, depth: 25, budget: 1e6, setup, gspro: false, hasPc: false, outdoor: false }).sort((a, b) => a.total - b.total);
const net = build('net'), screen = build('screen'), total = (list: typeof net, m: Monitor) => usd(list.find((o) => o.monitor.id === m.id)!.total);
const names = (f: (m: Monitor) => boolean) => monitors.filter(f).map((m) => m.name).join(', ');
const range = (list: typeof net) => `${usd(list[0].total)} (${list[0].monitor.name}) to ${usd(list.at(-1)!.total)} (${list.at(-1)!.monitor.name})`;
const monitor = (m: Monitor) => `### ${m.name}

- Price: ${usd(m.price)}${m.priceNote ? ` (${m.priceNote})` : ''}
- Type and position: ${m.tech}, ${m.unitFt.toLowerCase()}${m.place === 'behind' ? ' the ball' : ''}
- Depth for a full swing: ${fullDepth(m, 'net')} ft with a net, ${fullDepth(m, 'screen')} ft with a screen. Least we accept: ${needDepth(m, 'net')} ft and ${needDepth(m, 'screen')} ft
- Room listed by a maker or retailer: ${m.room}
- Use: ${m.use}. Battery or power: ${m.power}. Display: ${m.display}
- Golf balls: ${m.balls}
- GSPro: ${m.gspro === 'Yes' ? 'on the GSPro supported list' : m.gspro.toLowerCase()}
- Plans: ${m.planNote}
- Good: ${m.good}
- Watch for: ${m.catch}
- Full build, first year: ${total(net, m)} with a net, ${total(screen, m)} with a screen and projector
- Details: ${page[m.id] ? g(page[m.id]) : abs('/launch-monitors/')}`;
export const GET = () => new Response(`# My Golf Bay

> A free planner and buying guides for home golf simulators in the United States. Enter a ceiling height, room size and budget, and the planner draws the bay to scale and lists the equipment that fits.

Recommendations are based on published specifications and prices, not hands-on testing. Prices are in US dollars, were checked ${CHECKED}, and leave out tax and shipping. They change often, so confirm them with the seller. Some store links may earn a commission, which does not change the order of results.

## Tools

- [Bay planner](${abs('/')}): enter room size and budget to get a to-scale drawing, a parts list and the total cost. Free, no account.
- [Launch monitor comparison](${abs('/launch-monitors/')}): ${monitors.length} units side by side on price, room, power, golf balls and yearly plans

## Room size: key facts

- Ceiling: 9 ft is the usual minimum, and 10 ft suits most golfers with a driver. Under 9 ft, test every club slowly first. [Low ceiling guide](${g('golf-simulator-low-ceiling')})
- Depth: a ${GAP} ft gap behind the net or screen + ball flight (${FLIGHT.net} ft to a net, ${FLIGHT.screen} ft to a screen) + space behind the ball.
- Space behind the ball: ${SWING.full} ft for a full swing. Under ${SWING.tight} ft we rule the room out. Units that sit behind the ball may need more.
- Width: 10 ft or more for one golfer, and about 14 ft for right- and left-handed players together.
- ${parts.enc8.name}: ${parts.enc8.note.toLowerCase()}. ${parts.enc10.name}: ${parts.enc10.note.toLowerCase()}.

## Common questions

**How much does a home golf simulator cost?**
First-year totals with a new launch monitor and a hitting mat run from ${range(net)} with a net, and from ${range(screen)} with an enclosure, screen and projector. These use regular prices and include a yearly plan only where our planner counts one. A PC (we allow ${usd(parts.pc.price)}) is included only for units that require one. [Cost guide](${g('golf-simulator-cost')})

**Which launch monitors fit a short room?**
Units that sit beside the ball can work in a room too short for radar, but the golfer still needs space to swing: ${names((m) => m.place === 'beside')}. [Garage guide](${g('garage-golf-simulator')})

**Which launch monitors need a long room?**
Units that sit behind the ball: ${monitors.filter((m) => m.place === 'behind').map((m) => `${m.name} (${needDepth(m, 'net')} ft with a net, ${needDepth(m, 'screen')} ft with a screen)`).join(', ')}.

**What is the cheapest launch monitor in this comparison?**
At regular prices: ${[...monitors].sort((a, b) => a.price - b.price).slice(0, 3).map((m) => `${m.name} at ${usd(m.price)}`).join(', then ')}. Sales can change the order. [Budget guide](${g('best-budget-golf-simulator')})

**Which ones can also be used outdoors?**
${names((m) => !m.indoorOnly)}. [Portable launch monitor guide](${g('best-portable-golf-launch-monitor')})

**Which ones work with GSPro?**
Yes: ${names((m) => m.gspro === 'Yes')}. With a paid plan: ${names((m) => m.gspro === 'With paid plan')}. Not supported: ${names((m) => m.gspro === 'Not supported')}. GSPro itself costs ${parts.gspro.note}.

**Which ones need special golf balls?**
${monitors.filter((m) => m.balls !== 'Any').map((m) => `${m.name}: ${m.balls.charAt(0).toLowerCase() + m.balls.slice(1)}`).join('. ')}.

## Launch monitors

${monitors.map(monitor).join('\n\n')}

## Other equipment in our builds

${Object.values(parts).map((p) => `- ${p.name}: ${usd(p.price)}. ${end(p.note)}.`).join('\n')}

## Guides

${guides.map((x) => `- [${x.title}](${g(x.slug)}): ${x.text}`).join('\n')}

## About

- [About and method](${abs('/about/')}): how the planner works out fit, order and price
- [Affiliate disclosure](${abs('/affiliate-disclosure/')})
- [Privacy](${abs('/privacy/')})${CONTACT_EMAIL ? `\n- Contact: ${CONTACT_EMAIL}` : ''}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
