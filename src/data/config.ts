// Fill in after the affiliate accounts are approved. Every buy link on the site is built from here and products.ts.
export const AMAZON_TAG = ''; // e.g. 'mygolfbay-20'
export const GTM_ID = 'GTM-WXMFZNLG'; // Google Tag Manager, carries Google Analytics 4. Empty turns it off.
export const CONTACT_EMAIL = 'hello@mygolfbay.com'; // Empty hides every contact link.
export const PUBLISHED_ISO = '2026-12-23'; // set to the real launch day before the first deploy
export const CHECKED = 'December 23, 2026';
export const CHECKED_ISO = '2026-12-23';
// Guides added or rechecked after the date above: page date shown to readers and sent to search engines.
export const GUIDE_DATES: Record<string, { published: string; checked: string; label: string }> = {
  'is-a-golf-simulator-worth-it': { published: '2026-12-24', checked: '2026-12-24', label: 'December 24, 2026' },
  'square-omni-vs-home-edition': { published: '2026-12-25', checked: '2026-12-25', label: 'December 25, 2026' },
  'phigolf-2-vs-optishot-2': { published: '2026-12-27', checked: '2026-12-27', label: 'December 27, 2026' },
  'golf-simulator-tees': { published: '2026-12-28', checked: '2026-12-28', label: 'December 28, 2026' },
  'retractable-golf-simulator-screen': { published: '2026-12-30', checked: '2026-12-30', label: 'December 30, 2026' },
  'uneekor-eye-mini': { published: '2026-12-31', checked: '2026-12-31', label: 'December 31, 2026' },
  'used-golf-launch-monitor': { published: '2027-01-01', checked: '2027-01-01', label: 'January 1, 2027' },
  'golf-simulator-packages': { published: '2027-01-02', checked: '2027-01-02', label: 'January 2, 2027' },
};
