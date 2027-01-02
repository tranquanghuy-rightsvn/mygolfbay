// PlayBetter prices read on January 2, 2027. `pack` is the 10 ft SimStudio COMPLETE package, `alone` is the same launch monitor sold by itself.
export const STUDIO = 2495;
export const packs = [
  { name: 'Garmin R10', alone: 499.99, pack: 2994.99 },
  { name: 'Rapsodo MLM2PRO', alone: 549.99, pack: 3044.99 },
  { name: 'Square Golf Home Edition', alone: 699.99, pack: 3194.99 },
  { name: 'FlightScope Mevo Gen2', alone: 1149, pack: 3644 },
  { name: 'Square Omni', alone: 1599.99, pack: 4094.99 },
  { name: 'SkyTrak ST MAX', alone: 1695, pack: 3995 },
  { name: 'SkyTrak ST PRO', alone: 4995, pack: 6495 },
  { name: 'Garmin R50', alone: 4999.99, pack: 7494.99 },
];
/** What a package saves against buying the same things apart. Negative means the package costs more. */
export const saved = (pack: number, monitor: number, rest: number) => Math.round((monitor + rest - pack) * 100) / 100;
