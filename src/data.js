export const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const PHONE = '+910000000000';
export const PHONE_TXT = '+91 00000 00000';
export const WA = 'https://wa.me/910000000000';
export const EMAIL = 'info@example.com';
export const SHOW_SAMPLE_BADGE = true;

export const IMG = {
  land: '1500382017468-9049fed747ef',
  apt: '1545324418-cc1a3fa10c00',
  home: '1600585154340-be6161a56a0c',
  house: '1570129477492-45c003edd2be',
  site: '1504307651254-35680f356dfd',
  plans: '1503387762-592deb58ef4e',
  tower: '1580587771525-78b9dba3b914',
  elev: '1600596542815-ffad4c1539a9',
  villa: '1613490493576-7fde63acd811',
  dusk: '1494526585095-c41746248156',
  green: '1577495508048-b635879837f1'
};

export const PROJECTS = [
  {
    slug: 'sample-residency', type: 'apartment', name: 'Sample Residency', loc: 'Sample Area, Hyderabad',
    region: 'Hyderabad', img: IMG.apt, status: 'Under construction', statusKey: 'ongoing', meta: '2, 2.5 & 3 BHK',
    rera: 'TS RERA: to be added', price: 'From ₹ 00 L'
  },
  {
    slug: 'sample-layout-one', type: 'layout', name: 'Sample Layout One', loc: 'Sample Location, Andhra Pradesh',
    region: 'Andhra Pradesh', img: IMG.land, status: 'Plots available', statusKey: 'ongoing', meta: '167 – 267 sq. yds',
    rera: 'Approval: to be added', plots: 120, acres: '00 acres', price: 'On request'
  },
  {
    slug: 'sample-layout-two', type: 'layout', name: 'Sample Layout Two', loc: 'Sample Location, Andhra Pradesh',
    region: 'Andhra Pradesh', img: IMG.house, status: 'Plots available', statusKey: 'ongoing', meta: '200 – 300 sq. yds',
    rera: 'Approval: to be added', plots: 85, acres: '00 acres', price: 'On request'
  },
  {
    slug: 'sample-layout-three', type: 'layout', name: 'Sample Layout Three', loc: 'Sample Location, Telangana',
    region: 'Telangana', img: IMG.green, status: 'Launching soon', statusKey: 'upcoming', meta: '150 – 240 sq. yds',
    rera: 'Approval: to be added', plots: 60, acres: '00 acres', price: 'On request'
  }
];

export const GALLERY = [
  { id: IMG.elev, cap: 'Sample elevation' },
  { id: IMG.apt, cap: 'Sample apartment' },
  { id: IMG.villa, cap: 'Sample villa' },
  { id: IMG.site, cap: 'Sample construction site' },
  { id: IMG.dusk, cap: 'Sample entrance at dusk' },
  { id: IMG.green, cap: 'Sample green zone' }
];

export const FAQ = [
  ['Are your projects RERA registered?', 'Each project page shows its RERA registration number and a link to the official RERA website, so you can verify it yourself. (Sample answer.)'],
  ['Can I visit the site before booking?', 'Yes. Book a visit online or on WhatsApp and our team will take you around the project.'],
  ['Do you help with bank loans?', 'Sample answer. Confirm the list of partner banks with the company before launch.'],
  ['Can NRIs buy from abroad?', 'Sample answer. The remote buying process is to be confirmed with the company and its legal advisor.'],
  ['Can you build a house on a plot I buy from you?', 'Sample answer. This service is planned and will be confirmed by the company.']
];

export const TESTIMONIALS = [
  { q: 'They showed us every approval before we paid anything. Registration took one visit.', i: 'RK', n: 'Sample Buyer', r: 'Plot owner, Layout One' },
  { q: 'We get dated photos of our apartment every month, even though we live in Bengaluru.', i: 'SP', n: 'Sample Buyer', r: 'Apartment owner, Hyderabad' },
  { q: 'Buying from the US was easy. The team answered calls on our time zone.', i: 'AM', n: 'Sample NRI Buyer', r: 'New Jersey, USA' },
  { q: 'Roads, drainage and lights were finished before handover, as promised.', i: 'VN', n: 'Sample Buyer', r: 'Plot owner, Layout Two' }
];
