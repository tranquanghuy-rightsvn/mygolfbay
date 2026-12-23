import { guides } from '../data/guides'; import { monitors } from '../data/products'; import { CHECKED } from '../data/config'; import { abs } from '../lib/schema';
export const GET = () => new Response(`# My Golf Bay

> A free planner and buying guides for home golf simulators in the United States. Enter a ceiling height, room size and budget, and the planner draws the bay to scale and lists the equipment that fits.

Recommendations are based on published specifications and prices, not hands-on testing. Prices and specs were checked ${CHECKED}. Some store links may earn a commission.

## Tools

- [Bay planner](${abs('/')}): room fit, parts list and total cost
- [Launch monitor comparison](${abs('/launch-monitors/')}): ${monitors.map((m) => m.name).join(', ')}

## Guides

${guides.map((g) => `- [${g.title}](${abs(`/guides/${g.slug}/`)}): ${g.text}`).join('\n')}

## About

- [About and method](${abs('/about/')})
- [Affiliate disclosure](${abs('/affiliate-disclosure/')})
- [Privacy](${abs('/privacy/')})
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
