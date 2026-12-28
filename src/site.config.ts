// Edit this file to make the site yours. Everything on the page comes from here.
// The build checks it against src/config/schema.ts and stops with a clear message if anything is off.
//
// This sample is a FICTIONAL business. The phone number is in the 555-01xx range reserved for
// fiction, the email is on the reserved example.com domain, and the ZIP code doesn't exist.

import type { SiteConfigInput } from './config/schema';

export const siteConfig = {
  demo: true,
  name: 'Sample Plumbing Co.',
  tagline: 'Plumbing repairs and installs, explained before we start.',
  description: 'Sample Plumbing Co. is a fictional plumbing business used to demonstrate this landing-page template.',
  phone: '(555) 555-0142',
  email: 'hello@example.com',
  address: { street: '100 Example Street', city: 'Anytown', region: 'CA', postalCode: '00000' },
  serviceArea: ['Anytown', 'North Anytown', 'Lakeview', 'Hillcrest', 'Old Town', 'Riverbend'],
  services: [
    { name: 'Leak repair', description: 'Finding and fixing leaks in supply lines, fixtures and fittings.' },
    { name: 'Water heaters', description: 'Repair and replacement of tank and tankless water heaters.' },
    { name: 'Drain cleaning', description: 'Clearing kitchen, bath and main-line clogs.' },
    { name: 'Fixture installs', description: 'Faucets, toilets, showers and garbage disposals.' },
  ],
  highlights: ['Free estimates', 'Upfront pricing', 'Evening appointments'],
  hours: [
    { days: 'Monday to Friday', time: '7 am to 7 pm' },
    { days: 'Saturday', time: '8 am to 2 pm' },
  ],
  license: { number: 'DEMO-0000', authority: 'Demo License Board (fictional)' },
} satisfies SiteConfigInput;
