// Lowest new prices we saw (December 23, 2026 to January 1, 2027) and the maker's fee to change owner. Sources are listed in the guide.
export const usedUnits = [
  { name: 'Garmin Approach R10', list: 600, price: 500, fee: 0 },
  { name: 'Rapsodo MLM2PRO', list: 700, price: 550, fee: 0 },
  { name: 'FlightScope Mevo Gen2', list: 1299, price: 1299, fee: 0 },
  { name: 'Uneekor EYE MINI LITE', list: 1999, price: 1999, fee: 100 },
  { name: 'Bushnell Launch Pro', list: 3000, price: 2495, fee: 250 },
];
/** The most to pay a private seller. `safe` is the share of the new price kept back because there is no warranty. */
export const ceiling = (price: number, fee = 0, software = 0, safe = 0.2) => price * (1 - safe) - fee - software;
