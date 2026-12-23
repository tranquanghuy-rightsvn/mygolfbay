// Main menu. pic is a key of productPhotos. Keep the wording short.
export type MenuLink = { href: string; title: string; text: string; pic?: string };
const g = (slug: string) => `/guides/${slug}/`;
export const menu: { title: string; links: MenuLink[]; all?: [string, string] }[] = [
  { title: 'Plan your room', links: [
    { href: g('garage-golf-simulator'), title: 'Garage', text: 'Depth, width and door tracks' },
    { href: g('golf-simulator-low-ceiling'), title: 'Low ceiling', text: 'What works under 9 ft' },
    { href: g('golf-simulator-bay'), title: 'Bay size and layout', text: 'Drawn to scale from above' },
    { href: g('golf-simulator-cost'), title: 'Cost', text: 'Three builds, part by part' },
    { href: g('best-budget-golf-simulator'), title: 'Budget builds', text: 'Under $1,500 and $4,000' },
    { href: g('best-golf-simulator-for-home'), title: 'Best for home', text: 'Picks sorted by room size' },
  ] },
  { title: 'Launch monitors', links: [
    { href: g('garmin-r10-golf-simulator'), title: 'Garmin R10', text: 'Space, setup and cost', pic: 'r10' },
    { href: g('rapsodo-mlm2pro'), title: 'Rapsodo MLM2PRO', text: 'With and without a plan', pic: 'mlm2pro' },
    { href: g('skytrak-golf-simulator'), title: 'SkyTrak ST MAX', text: 'Membership and packages', pic: 'stmax' },
    { href: g('bushnell-launch-pro'), title: 'Bushnell Launch Pro', text: 'Which plan you need', pic: 'launchpro' },
    { href: g('square-golf-vs-garmin-r10'), title: 'Square Golf vs R10', text: 'Which suits your room', pic: 'square' },
    { href: g('best-portable-golf-launch-monitor'), title: 'Portable picks', text: 'For the range and home', pic: 'mevo' },
  ], all: ['/launch-monitors/', 'Compare all 9 launch monitors'] },
  { title: 'Equipment', links: [
    { href: g('best-projector-for-golf-simulator'), title: 'Projectors', text: 'Throw ratio and mounting', pic: 'projector' },
    { href: g('golf-simulator-enclosure'), title: 'Enclosures', text: 'Sizes and room needed', pic: 'enc10' },
    { href: g('golf-impact-screen'), title: 'Impact screens', text: 'Materials and bounce-back', pic: 'enc8' },
    { href: g('best-golf-hitting-mats'), title: 'Hitting mats', text: 'Basic turf to real-tee', pic: 'fiberbuilt' },
    { href: g('golf-net-with-mat'), title: 'Nets', text: 'Size, weight and price', pic: 'net' },
    { href: g('golf-simulator-software'), title: 'Software', text: 'GSPro, E6, Awesome Golf', pic: 'r50' },
  ] },
];
