// Site-wide copy and links. Edit here; every page reads from this file.

export const site = {
  name: 'Studio Sanka',
  // Update when the domain is registered (brief: studiosanka.org or sixeyes.build).
  url: 'https://studio-sanka.vercel.app',
  oneLiner:
    'Studio Sanka is an open-source hardware collective from Singapore. We design robots anyone can build from hardware-store parts, and give them away.',
  // Brief gave four options. Swap the index to try another.
  taglines: [
    'Hardware-store robots.',
    'Ordinary parts. Extraordinary machines.',
    'Built from the parts bin.',
    'Free to build. Fun to build.',
  ],
  tagline: 'Ordinary parts. Extraordinary machines.',
  madeAt: 'Made by Engineering Product Development Students (EPD) at SUTD',
}

export const links = {
  github: 'https://github.com/studiosanka',
  repo: 'https://github.com/studiosanka/sixeyes',
  issues: 'https://github.com/studiosanka/sixeyes/issues',
  // GitHub Discussions is switched off on the repo today. Set to the URL once enabled.
  discussions: null as string | null,
  // No public contact address yet. Set to e.g. 'mailto:hello@...' when there is one.
  contact: null as string | null,
  sutd: 'https://www.sutd.edu.sg',
  // Page for the Innovation Maker Breaker Space (IMBS) at the SUTD Hostel. No public page found yet: set the URL and the About page links to it.
  imbs: null as string | null,
}

// Top-level nav: the products, then the studio pages. Each product's own sections (Build, Drive, ...) live in its
// sub-nav, see src/data/products.ts. Home is the logo.
export const nav = [
  { label: 'SixEyes', href: '/sixeyes' },
  { label: 'OpenActua', href: '/openactua' },
  { label: 'OpenESC', href: '/openesc' },
  { label: 'For schools', href: '/schools' },
  { label: 'Community', href: '/community' },
  { label: 'About', href: '/about' },
]

export const licences = [
  { label: 'Apache 2.0', what: 'firmware and software', href: `${links.repo}/blob/main/LICENSE` },
  { label: 'CERN-OHL-S-2.0', what: 'hardware designs', href: `${links.repo}/blob/main/hardware/LICENSE` },
  { label: 'CC-BY-4.0', what: 'documentation', href: `${links.repo}/blob/main/docs/LICENSE` },
]

// The three principles: the site's manifesto (brief, "Who we are").
export const principles = [
  {
    n: '01',
    title: 'Off the shelf',
    body: "NEMA17 steppers, TMC2209 drivers, common bearings and screws, PLA or PETG. If a hardware store or LCSC doesn't stock it, we design it out.",
    doodle: 'bolt',
  },
  {
    n: '02',
    title: 'Built by hand',
    body: 'Through-hole boards you can solder with an iron. Order PCBs from JLCPCB, parts from LCSC, print the rest.',
    doodle: 'iron',
  },
  {
    n: '03',
    title: 'Generic, but elegant',
    body: 'Cheap parts are no excuse for an ugly machine. The creativity goes into making ordinary parts look and move well.',
    doodle: 'gear',
  },
] as const

// From the README credits table. NOT shown on the site for now: waiting for the team to confirm names and roles.
// To bring the credits back, import `team` in src/pages/about.astro and list it again.
export const team = [
  { name: 'Vincent Santosa', handle: 'markantosa', role: 'Project lead. Firmware, system architecture, joint PCB design.' },
  { name: 'Chai', handle: 'sevenovaa', role: 'Mechanical design: continuing the cycloidal drive.' },
  { name: 'Ren Jie', handle: 'trenjie03', role: 'Mechanical design: the original cycloidal drive.' },
  { name: 'Audrey', handle: 'odriyy', role: 'Leader PCB design (Alpha/Beta, archived).' },
]

// Highlighted on the home page, About, For schools and the footer. Not a legal claim of non-profit status
// (the brief says avoid "non-profit" unless an entity is registered), just what is true: no company, no profit.
export const notCompany = {
  stamp: 'Not a company',
  headline: "We're not a company. Nobody makes a cent from this.",
  body: "Studio Sanka is a group of people making free designs. We don't sell anything, we don't take payment, and none of us receive any profit from SixEyes. Whatever you save by building it yourself stays with you.",
  credit: 'The designs are free to use. If you sell something made from them, you must credit Studio Sanka for the design.',
  short: 'Not a company. No profit. Free, forever.',
}
