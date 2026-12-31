// Everything the site says about OpenESC (SK-03). Hand-copied from the OpenESC README and docs/ESC_Design_Spec.md
// (README and docs/TWO_BOARD.md as of 2026-12-31; circuit values from spec v0.6). It is NOT synced yet: add a sync script like sync-sixeyes.mjs.
// Honest status rule: nothing here has been built or tested, and the copy must say so.

export const openesc = {
  repo: 'https://github.com/studiosanka/openESC',
  partNo: 'SK-03',
  name: 'OpenESC',
  headline: 'An ESC you can fix with a soldering iron.',
  summary:
    'OpenESC is an open-source brushless speed controller. Every part, the microcontroller included, is through-hole, so a failed part is a swap and not a write-off.',
  why: "Most small speed controllers are surface-mount. When one part fails the board is hard to diagnose and harder to rework, especially for newer team members, so the usual repair is to buy another. OpenESC is through-hole from the microcontroller to the MOSFETs, designed so you can probe it, replace one part and carry on. The firmware will be custom and open, but it is not written yet.",
}

// What through-hole changes in practice (design intent, not measured results).
export const intent = [
  { k: 'Debug', v: 'Every pin and net is reachable with a multimeter probe.' },
  { k: 'Repair', v: 'Replace the one failed part, not the whole controller.' },
  { k: 'Learn', v: 'Build a real motor controller from scratch, then read its firmware.' },
  { k: 'Source', v: 'Every part is available from LCSC and JLCPCB.' },
]

// Design targets from the spec (v0.6, "design B", 2026-12-21). Targets, not measurements.
export const specs = [
  { k: 'Input', v: '3S–6S LiPo', note: '4S–6S recommended: at 3S the 12 V regulator drops out. A 33 V TVS clamps spikes. There is no reverse-polarity protection.' },
  { k: 'Current', v: '30 A target, 50 A build option', note: 'The continuous rating depends on cooling and is not established. The 50 A build needs a different shunt.' },
  { k: 'Drive', v: 'Sensorless six-step', note: 'The firmware is not written yet.' },
  { k: 'Control input', v: 'RC PWM 1000–2000 µs', note: 'No DShot: this microcontroller cannot decode it fast enough.' },
  { k: 'Microcontroller', v: 'ATmega328P-PU', note: 'DIP-28, 16 MHz crystal, 5 V logic. Programmed over a 6-pin ICSP header.' },
  { k: 'Gate drive', v: '3 × IR2110PBF, 6 or 12 × IRFB4110PBF', note: 'Supplies: L7812 (12 V) and L7805 (5 V) linear regulators.' },
  { k: 'Sensing', v: '1 mΩ shunt, op-amp, three back-EMF dividers', note: 'An LM358P amplifies the shunt signal (gain 11). A hardware comparator trips at about 41 A.' },
  { k: 'Construction', v: 'Through-hole only', note: 'DIP and TO-220 parts, from LCSC. Two 2-layer boards from JLCPCB.' },
  { k: 'Size', v: '36.5 × 100 mm per board', note: 'Both boards are made on one 75 × 100 mm plate, then stacked.' },
]

// The two stacked boards (docs/TWO_BOARD.md) and the two current ratings.
export const boards = [
  { k: 'Logic board', v: 'Microcontroller, gate drivers, supplies', note: 'ATmega328P, three IR2110 drivers, the 12 V and 5 V regulators, back-EMF dividers and the shunt amplifier.' },
  { k: 'Base board', v: 'Battery, MOSFETs, motor wires', note: 'XT60 input, signal input, all the FETs, the shunt, bus capacitors and the TVS.' },
  { k: 'Joined by', v: 'One 2 × 8 header and two standoffs', note: 'A long-pin header soldered to both boards, no socket, with two M3 × 8 mm standoffs.' },
]
export const ratings = [
  { k: '30 A', v: 'Six MOSFETs', note: 'One IRFB4110 per switch. The other six footprints stay empty.' },
  { k: '50 A', v: 'Twelve MOSFETs', note: 'Two in parallel per switch, each with its own gate resistor. This build also needs a different shunt: that part of the design is open.' },
]

// Cost. Parts prices were checked against live LCSC data on 2026-12-21 (OpenESC repo: docs/PRICE_VERIFICATION.md). PCB and connectors are estimates.
export const cost = {
  target: 'About S$30 per board at 5 boards (about US$23–24).',
  rows: [
    { k: 'LCSC parts, 30 A build', v: 'US$18.05 per board at 5 boards', note: 'US$27.75 for one board, US$14.41 each at 20. Checked on live LCSC prices with their minimum order quantities. Draft BOM: it lists two bulk capacitors since removed, and not the extra parts in the schematic (about US$0.5–1).' },
    { k: 'LCSC parts, 50 A build', v: 'US$20.95 per board at 5 boards', note: 'Before the shunt change, heavier connectors and extra bulk capacitors.' },
    { k: 'PCB and connectors', v: 'About US$5–6 per board', note: 'Estimate, not a quote.' },
  ],
  note: 'Supply risks: the ATmega328P-PU was out of stock at LCSC on 2026-12-21, and DigiKey and Microchip list the IR2110PBF gate driver as "not for new designs". Prices change daily.',
}

export const status = [
  { part: 'Schematic (two-board design)', level: 'done', note: 'One A2 sheet. ERC: 0 violations. Netlist cross-check passes.' },
  { part: 'Parts library', level: 'done', note: 'From the LCSC and JLCPCB data. The LM358P has no LCSC part yet.' },
  { part: 'Datasheet verification', level: 'done', note: 'Done for the critical parts. Some items are still open.' },
  { part: 'Price check', level: 'done', note: 'Parts prices checked against live LCSC data on 2026-12-21.' },
  { part: 'PCB placement', level: 'wip', note: 'Both boards placed by hand. Design rule check is not clean yet (about 168 errors).' },
  { part: 'PCB routing', level: 'todo', note: 'Not started.' },
  { part: 'Thermal simulation', level: 'todo', note: 'Not started.' },
  { part: 'Firmware', level: 'todo', note: 'Not started. There is a plan.' },
  { part: 'Built and tested', level: 'todo', note: 'No. Nothing has been built yet.' },
] as const

// Stated plainly because this board switches tens of amps from a LiPo pack.
export const limits = [
  { k: 'Overcurrent trip is not latching', v: 'A hardware comparator shuts the drivers down at about 41 A, but it resets itself. The firmware has to latch it.' },
  { k: 'Op-amp not yet checked', v: 'The LM358P offset and its input range near ground are not verified. Firmware must calibrate zero current at start-up.' },
  { k: 'No temperature sensor', v: 'So no over-temperature protection.' },
  { k: 'No DShot', v: 'RC PWM only, because of the microcontroller.' },
  { k: '50 A is open', v: 'The shunt value and the gate resistors for the twelve-MOSFET build are not decided.' },
  { k: 'No reverse-polarity protection', v: 'Connecting the battery backwards will destroy the board.' },
]
