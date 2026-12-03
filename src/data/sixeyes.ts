// Everything the site says about SixEyes. Edit here; pages read from this file.
// Facts come from the SixEyes README / docs. Anything marked TODO is not decided or not written yet.
import bom from './bom.json'
import status from './status.json'

export { bom, status }

// The brief asks to pick one DOF phrasing. README headline says "6-DOF"; its body says "5-DOF arm plus a gripper".
// Decided: the site says 6 DOF (matches the repo headline); the note keeps the 5 + gripper detail.
export const dof = { value: '6', unit: 'DOF', note: 'three stepper joints, plus wrist roll, wrist pitch and the gripper on MG996R servos' }

export const sixeyes = {
  partNo: 'SK-01',
  name: 'SixEyes',
  headline: 'A robot arm you can build from hardware-store parts.',
  summary:
    'SixEyes is an open-source arm built from 3D-printed cycloidal gearboxes, NEMA17 stepper motors and a hand-solderable PCB. It is a work in progress, and this site says so.',
  // Spec stickers: value is what counts up, prefix/suffix are shown around it.
  stickers: [
    { prefix: '~S$', value: 250, unit: 'whole arm', hint: 'Prints, mechanics and electronics. Power supply and computer not included. Still being verified: the mechanical parts are not priced yet.' },
    { value: dof.value, unit: dof.unit, hint: dof.note },
    { value: '500 g', unit: '@ 500 mm', hint: 'Design target. Not yet measured on a built arm.' },
  ],
}

// TE-style spec sheet for /sixeyes.
export const specs = [
  { k: 'Payload', v: '500 g @ 500 mm', note: 'design target' },
  { k: 'Degrees of freedom', v: dof.value + ' (' + dof.note + ')' },
  { k: 'Joint motors', v: '4 × NEMA17, 40 mm class', note: 'shoulder uses two motors on one gearbox' },
  { k: 'Wrist and gripper', v: '3 × MG996R servos', note: 'wrist roll, wrist pitch and gripper; open-loop (PWM, no feedback)' },
  { k: 'Gear ratio', v: '1:25', note: '3D-printed cycloidal' },
  { k: 'Feedback', v: 'AS5600 magnetic encoder', note: 'one per joint board' },
  { k: 'Bus', v: 'CAN, 1 Mbps', note: 'linear chain' },
  { k: 'Controller', v: 'ESP32-C6 Super Mini × 4', note: 'one per joint board' },
  { k: 'Drivers', v: 'TMC2209 × 4' },
  { k: 'Cost', v: '~S$250', note: 'power supply and computer not included' },
  { k: 'Build time', v: 'TBC', note: 'nobody has built one yet' }, // TODO: fill in once a build is timed
  { k: 'Skill level', v: 'You can solder with an iron', note: 'through-hole only, no SMD' },
]

// Exploded view: part callouts (brief, homepage beat 2).
export const parts = [
  { id: 'P1', label: 'Cycloidal gearbox', spec: '1:25 · printed', glyph: 'gearbox' },
  { id: 'P2', label: 'Motors', spec: 'NEMA17 × 4 · MG996R servo × 3', glyph: 'motor' },
  { id: 'P3', label: 'Universal Joint PCB', spec: '× 4 · through-hole', glyph: 'pcb' },
  { id: 'P4', label: 'ESP32-C6', spec: 'Super Mini module', glyph: 'esp' },
  { id: 'P5', label: 'TMC2209', spec: 'stepper driver module', glyph: 'driver' },
  { id: 'P6', label: 'AS5600', spec: 'magnetic encoder', glyph: 'encoder' },
] as const

// The four boards, chained on CAN (brief: "draw it as a little chain diagram").
export const chain = [
  { partNo: 'SK-J1', name: 'Base', role: 'Bus master. USB-C to your computer. Stepper 1.' },
  { partNo: 'SK-J2L', name: 'Shoulder L', role: 'CAN node. Stepper 2A.' },
  { partNo: 'SK-J2R', name: 'Shoulder R', role: 'CAN node. Stepper 2B, inverse direction.' },
  { partNo: 'SK-J3', name: 'Elbow', role: 'CAN node. Stepper 3, plus 3 MG996R servos for wrist roll, wrist pitch and gripper.' },
]

// Receipt card (brief beat 4). Numbers come from docs/reference/BUDGET.md in the repo (average survey prices, 2026-10-27).
// `amount: null` means no price yet (shown as "tbc"). Update when the repo's budget changes.
export const cost = {
  target: '~S$250',
  lines: [
    { item: 'Bare PCBs (JLCPCB, 5 pcs)', amount: 'S$12.62', note: 'estimate, before shipping' },
    { item: 'Electronics: LCSC parts (BOM v1.2)', amount: 'S$65.00', note: 'single-qty prices incl. minimum orders' },
    { item: 'Modules and other electronics', amount: 'S$67.66', note: 'ESP32-C6, TMC2209, AS5600, magnets, leads, fuse, wire' },
    { item: 'Motors and servos: 4 × NEMA17, 3 × MG996R', amount: 'S$41.11', note: 'average of AliExpress listings' },
    { item: 'Mechanical: bearings, screws, inserts, filament', amount: null },
  ],
  footnote: 'Power supply (24 V), computer and shipping not included.',
  draft: 'Priced so far: S$186.39 of S$250 at average survey prices (S$174.36 at low, S$239.06 at high). S$63.61 is left for the mechanical parts, which are not priced yet, so the S$250 claim is not verified.',
}

// Build stages (brief beat 5). Order follows the repo's numbered guides, which is the source of truth:
// flash comes before assemble there. `doc` is the slug of the synced guide it renders (see GUIDES in scripts/sync-sixeyes.mjs); null = no guide yet.
// time/difficulty/tools/parts: tools and parts come from the docs; time and difficulty are TODO estimates.
export const stages = [
  {
    slug: 'order',
    n: 1,
    verb: 'Order',
    title: 'Order the parts',
    doc: 'order',
    time: 'TBC',
    difficulty: 1,
    tools: ['A web browser', 'A payment card'],
    parts: ['LCSC BOM (v1.2)', 'PCBs from JLCPCB', 'NEMA17 motors × 4', '24 V power supply'],
  },
  {
    slug: 'print',
    n: 2,
    verb: 'Print',
    title: 'Print the mechanics',
    doc: 'print',
    time: 'TBC',
    difficulty: 2,
    tools: ['3D printer', 'PLA or PETG'],
    parts: ['Cycloidal gearbox parts', 'Arm links', 'Bearings and screws'],
  },
  {
    slug: 'solder',
    n: 3,
    verb: 'Solder',
    title: 'Build the PCB',
    doc: 'solder',
    time: 'TBC',
    difficulty: 2,
    tools: ['Soldering iron', 'Multimeter', 'Safety glasses', 'Flush cutters', 'Tweezers'],
    parts: ['Universal Joint PCB × 4', 'ESP32-C6 Super Mini', 'TMC2209 module', 'AS5600 module'],
  },
  {
    slug: 'flash',
    n: 4,
    verb: 'Flash',
    title: 'Flash the firmware',
    doc: 'flash',
    time: 'TBC',
    difficulty: 2,
    tools: ['Computer with VS Code + PlatformIO', 'USB-C cable'],
    parts: ['Assembled joint boards'],
  },
  {
    slug: 'assemble',
    n: 5,
    verb: 'Assemble',
    title: 'Assemble and test',
    doc: 'assemble',
    time: 'TBC',
    difficulty: 3,
    tools: ['Screwdrivers', 'Multimeter', 'Inline fuse + 24 V supply'],
    parts: ['Motors', 'Printed arm', 'Magnets', 'M3 standoffs and screws'],
  },
  {
    slug: 'move',
    n: 6,
    verb: 'Move',
    title: 'Make it move',
    doc: null,
    time: 'TBC',
    difficulty: 3,
    tools: ['Your computer'],
    parts: [],
    stub: 'The joint firmware does not generate steps yet, so the arm cannot move. This stage gets written when it can.',
  },
] as const

export type Stage = (typeof stages)[number]

export const youllNeed = 'a soldering iron, a 3D printer, a weekend or two.'

// "Who it's for" and the honest comparison (brief, /sixeyes). Qualitative on purpose: no numbers for
// commercial arms have been gathered yet. TODO: add real comparisons before launch.
export const audiences = [
  { who: 'School clubs and CCAs', why: 'A project with a whole-club shape: print, solder, code, assemble.' },
  { who: 'Poly and uni teams', why: 'A cheap arm to hack on: open firmware, open boards, a CAN bus to extend.' },
  { who: 'Makers', why: 'Everything is documented and off the shelf. Fork it.' },
]

export const comparison = {
  cols: ['', 'SixEyes', 'A commercial arm'],
  rows: [
    ['Cost', 'About S$250 target', 'TODO: add figures'],
    ['Ready to use', 'No. You build it, and it is unfinished', 'Yes'],
    ['Open designs', 'Everything', 'Varies'],
    ['What you learn', 'Soldering, printing, firmware, CAN', 'Using an arm'],
    ['Support', 'GitHub Issues, best effort', 'A company'],
  ],
}

export const teleop = {
  title: 'Next: the teleop gripper',
  body: 'A handheld leader arm that you move by hand, and SixEyes copies it. Nothing to build yet. It will get its own page under /projects when there is something to show.',
}

// Plain-English licences (brief, /community). Source: SixEyes CONTRIBUTING.md.
export const licencePlain = [
  { name: 'Apache 2.0', covers: 'Firmware and software', plain: 'Use it, change it, even sell products with it. Keep the licence notice.' },
  { name: 'CERN-OHL-S-2.0', covers: 'Hardware designs (KiCad, Gerbers, STL)', plain: 'Build it, change it, sell it. If you share or sell your version, you must publish its design files under the same licence and keep the Studio Sanka credit. We also ask that you credit Studio Sanka on the product or listing.' },
  { name: 'CC-BY-4.0', covers: 'Documentation', plain: 'Share and adapt it, even commercially, as long as you credit Studio Sanka and say what you changed.' },
]
