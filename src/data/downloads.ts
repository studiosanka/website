// Downloads page. One entry per file. `state: 'ready'` entries need an `href`; everything else renders as "coming soon".
// When Gerbers / STLs exist, publish them as GitHub Release assets and paste the asset URL into `href`.
import { bom, } from './sixeyes'
import { links } from './site'

export type Download = {
  id: string
  file: string
  version: string | null
  size: string | null
  forWhat: string
  sendTo: string
  state: 'ready' | 'soon'
  href: string | null
  note?: string
}

const kb = (bytes: number) => `${Math.max(1, Math.round(bytes / 1024))} KB`

export const downloads: Download[] = [
  {
    id: 'gerbers',
    file: 'Gerbers (zip)',
    version: 'v1.3',
    size: kb(908532),
    forWhat: 'PCB fabrication',
    sendTo: 'JLCPCB',
    state: 'ready',
    href: `${links.repo}/raw/main/hardware/pcb/gerbers/SXE-PCB-v1.3-FAB.zip`,
    note: 'Upload the zip as it is. 4 layers, 1.6 mm, HASL. Layout checks are clean. The first board has been built and its electronics tested on the bench, but not yet on a full arm.',
  },
  {
    id: 'bom-lcsc',
    file: 'BOM with LCSC part numbers (CSV)',
    version: bom.version,
    size: kb(bom.bytes),
    forWhat: 'Electronics',
    sendTo: 'LCSC (cart upload)',
    state: 'ready',
    href: bom.rawUrl,
    note: `${bom.lineCount} lines, ${bom.partCount} parts for all four boards. About US$${bom.totalUsd.toFixed(0)} before shipping.`,
  },
  {
    id: 'bom-mech',
    file: 'Mechanical BOM (screws, bearings, magnets)',
    version: null,
    size: null,
    forWhat: 'Hardware',
    sendTo: 'Hardware store, Shopee, Taobao',
    state: 'soon',
    href: null,
    note: 'Not written yet.',
  },
  {
    id: 'stl',
    file: 'STL pack + print settings',
    version: null,
    size: null,
    forWhat: '3D printing',
    sendTo: 'Your printer (PLA or PETG)',
    state: 'soon',
    href: null,
    note: 'Not published yet.',
  },
  {
    id: 'firmware',
    file: 'Firmware binaries + flashing tool',
    version: null,
    size: null,
    forWhat: 'Joint boards',
    sendTo: 'Your computer',
    state: 'soon',
    href: null,
    note: 'No binaries yet. For now you build from source: see the Flash guide.',
  },
  {
    id: 'all',
    file: 'Everything (one zip)',
    version: 'main',
    size: null,
    forWhat: 'Whole build',
    sendTo: 'Your computer',
    state: 'ready',
    href: `${links.repo}/archive/refs/heads/main.zip`,
    note: 'The whole repo as it is today, work in progress included. Becomes a versioned release later.',
  },
]

// "How to order" walkthrough (brief: with screenshots; screenshots are still TODO).
export const orderSteps = {
  jlcpcb: [
    'Download the Gerbers zip above.',
    'Go to jlcpcb.com, choose Order now, and upload the zip as it is (do not unzip it).',
    'Check the options: 4 layers, 1.6 mm thick, HASL finish, no impedance control.',
    'Pick a quantity of 5 (the cheapest tier that covers four boards), then check out.',
  ],
  lcsc: [
    'Download the LCSC BOM (CSV) above.',
    'Go to lcsc.com, open BOM Tool, and upload the CSV.',
    'Check every line matches, and note anything out of stock.',
    'Add the rest to your cart and check out.',
    'A few parts are not on LCSC (modules, magnets, wire). The Order guide lists them.',
  ],
}
