// Studio Sanka's products, in catalogue order. Everything that lists or links products reads this file:
// the top nav, the product sub-nav, the "More from the studio" rows, and (later) the studio home.
// To add a product: add an entry here, add its pages under src/pages/<slug>/, and put its data in src/data/<slug>.ts.

export type Tab = { label: string; href: string }
export type Product = {
  slug: string
  partNo: string
  name: string
  line: string // one sentence, used in catalogue rows
  status: string // honest, short: shown next to the name wherever the product is listed
  href: string
  tabs: Tab[] // the product sub-nav, first entry is the overview
}

export const products: Product[] = [
  {
    slug: 'sixeyes',
    partNo: 'SK-01',
    name: 'SixEyes',
    line: 'An open-source robot arm you can build from hardware-store parts.',
    status: 'Work in progress',
    href: '/sixeyes',
    tabs: [
      { label: 'Overview', href: '/sixeyes' },
      { label: 'Specs', href: '/sixeyes/specs' },
      { label: 'Build', href: '/sixeyes/build' },
      { label: 'Drive', href: '/sixeyes/drive' },
      { label: 'Downloads', href: '/sixeyes/downloads' },
    ],
  },
  {
    slug: 'openactua',
    partNo: 'SK-02',
    name: 'OpenActua',
    line: 'An open-source actuator controller: closed-loop stepper, servos, CAN and Bluetooth on one board.',
    status: 'Built and tested',
    href: '/openactua',
    tabs: [
      { label: 'Overview', href: '/openactua' },
      { label: 'Specs', href: '/openactua/specs' },
      { label: 'Power', href: '/openactua/power' },
      { label: 'Control', href: '/openactua/control' },
      { label: 'Build', href: '/openactua/build' },
    ],
  },
  {
    slug: 'openesc',
    partNo: 'SK-03',
    name: 'OpenESC',
    line: 'A through-hole brushless speed controller you can repair with a soldering iron.',
    status: 'In development',
    href: '/openesc',
    tabs: [{ label: 'Overview', href: '/openesc' }],
  },
]
