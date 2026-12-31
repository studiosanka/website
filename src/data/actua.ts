// Everything the site says about Actua (SK-02): the SixEyes Universal Joint PCB, marketed as a standalone
// open-source actuator controller. Hand-written from the SixEyes PCB design reference (docs/reference/v1.3_PCB_Design_Reference.md),
// the XL4016 and MCP2562 datasheets, and what the team has told us. It is NOT synced: when the Actua repo exists, add a sync script like sync-sixeyes.mjs.
// WORKING NAME: change `name` here and the slug in src/data/products.ts and src/pages/actua/ if the name changes.
// Honest status rule: only what has been seen working is marked done. Everything else says TBC. Datasheet limits are labelled as datasheet limits.

export const actua = {
  partNo: 'SK-02',
  name: 'Actua',
  headline: 'One hub for every actuator.',
  summary:
    'Actua is an open-source actuator controller: a closed-loop stepper driver, adjustable servo power and a CAN bus on one hand-solderable board. Put one on each mechanism and daisy-chain them.',
  why: 'Steppers, servos, brushless motors: each brings another controller and another perfboard. Actua runs a stepper and three servos or ESCs from one board, with signal and power daisy-chained to the next. Something broke? Fix it with an ordinary soldering iron.',
  // Where the board comes from, so nobody thinks this is a new unproven design.
  lineage:
    'The board is the Universal Joint PCB from SixEyes, where four of them drive the arm. Actua is that same board, documented and offered on its own.',
  repo: 'https://github.com/studiosanka/actua',
}

// The uses, in the order the page shows them. `tag` flags only the exceptions (the hero note covers what is tested); empty means no chip.
export const uses = [
  {
    k: 'One power input',
    href: '/actua/power',
    v: '12–24 V DC in. Every other rail is made on the board.',
    note: 'A buck converter makes the servo rail, an LDO makes 5 V, and the Super Mini makes 3.3 V. Keep the input at or below about 26 V: the stepper driver and the input protection stop there. Fuse the supply.',
    tag: 'Design',
  },
  {
    k: 'Closed-loop stepper',
    href: '/actua/control#loop',
    v: 'One NEMA17, with a magnetic encoder on the back of the board.',
    note: 'TMC2209 driver plus an AS5600 encoder read by the microcontroller. The encoder reads a magnet on the rear shaft of an ordinary single-shaft NEMA17.',
    tag: '',
  },
  {
    k: 'Three servo or ESC outputs',
    href: '/actua/power#servo',
    v: 'Servos run from an on-board supply you set, 6–8 V. An ESC takes only signal and ground, with its own red and black supply.',
    note: 'The voltage is set by two resistors on the buck converter, so you choose it when you build the board. v1.3 is built for 6.42 V. The same rail feeds the 5 V regulator for the CAN chip and microcontroller, so below about 5.5 V that regulator runs out of headroom, and above about 9 V it runs too hot without a heatsink. Set the voltage to your servo\'s rating before you plug a servo in: an MG996R is rated 4.8–7.2 V.',
    tag: 'ESC output not tested yet',
  },
  {
    k: 'Daisy-chain on CAN',
    href: '/actua/control#can',
    v: 'Board to board on a two-wire bus, with power passed through.',
    note: 'The CAN chip (MCP2562) is rated for up to 112 nodes on one bus. How many boards you can chain in practice is limited by the supply, the wire and the firmware: see Chain limits below.',
    tag: 'Longer chains not tried',
  },
  {
    k: 'Bluetooth, board by board',
    href: '/actua/control#ble',
    v: 'Each board has its own Bluetooth LE radio.',
    note: 'The ESP32-C6 Super Mini has Bluetooth LE built in, so each board can be reached on its own, for example from a phone while you tune one mechanism.',
    tag: '',
  },
  {
    k: 'Or just a buck converter',
    href: '/actua/power#buck-only',
    v: 'Leave off the control parts and use it as an adjustable buck converter board.',
    note: 'The power stage is an XL4016 buck converter. See the table below for what the datasheet allows and what this board is built for.',
    tag: 'Output range being decided',
  },
]

// The whole board as built (v1.3), with the logic modules and without them. Currents are design estimates, not measurements.
export const boardSpecs = [
  { k: 'Power in', full: '12–24 V DC', bare: '12–24 V DC' },
  { k: 'Adjustable output', full: '6.42 V as built, 6–8 V by resistor', bare: '6.42 V as built. About 3.3–9 V from 12 V in, up to 12 V from 24 V in' },
  { k: 'Output current', full: '5–6 A continuous, shared by servos and the logic', bare: '5–6 A continuous' },
  { k: 'Output on', full: '3 servo headers', bare: 'The same header pins' },
  { k: 'Stepper', full: '1 × NEMA17: TMC2209 and AS5600 encoder', bare: 'None' },
  { k: 'Signals', full: '3 × PWM for servos or ESCs', bare: 'None' },
  { k: 'Links', full: 'CAN, USB-C, Bluetooth LE, Wi-Fi', bare: 'None' },
  { k: 'Size', full: '52 × 60 mm', bare: '52 × 60 mm' },
]
export const boardNote = 'Buck only means the ESP32-C6, CAN chip, driver and encoder are left off. Currents and the output range are design estimates, not measured limits. An ESC is never powered from the board. Wi-Fi is built into the ESP32-C6 but the firmware does not use it yet.'

// What limits a long chain. Numbers here are datasheet limits or design estimates: nothing has been tried beyond the SixEyes four-board arm.
export const chainLimits = [
  { k: 'CAN nodes', v: 'Up to 112 per the MCP2562 datasheet', note: 'A transceiver limit. Real limits are lower: cable length and stubs at 1 Mbps, and how the firmware assigns node IDs (not documented yet).' },
  { k: 'Termination', v: 'Fit the 120 Ω resistor on the two end boards only', note: 'RCN1. Leave it off every board in the middle.' },
  { k: 'Power through the board', v: 'In and out screw terminals, listed at 24 A', note: 'That rating is the terminal listing\'s figure, not measured. The PCB copper between the two terminals is not rated on this page yet: TBC.' },
  { k: 'Current budget', v: 'About 1–1.5 A at 24 V per stepper board (estimate)', note: 'Servos add to that. The SixEyes budget is 6–8 A worst case for four boards at the supply, with a 7.5–8 A fuse. For a longer chain, feed power in at more than one point.' },
  { k: 'Boards in one chain', v: 'TBC', note: 'SixEyes is designed for four. A larger number has not been designed or tested.' },
]

export const features = [
  { k: 'Stepper and servos', v: 'On the same board', note: 'One TMC2209 stepper driver and three servo outputs' },
  { k: 'Closed loop', v: 'Magnetic encoder on every board', note: 'AS5600, read by the microcontroller' },
  { k: 'Daisy-chain CAN', v: 'Two-wire bus, board to board', note: 'CAN at 1 Mbps in SixEyes; in and out screw terminals' },
  { k: 'Bluetooth per board', v: 'Each board is addressable on its own', note: 'ESP32-C6 microcontroller' },
  { k: 'Adjustable servo power', v: 'Set from 6–8 V with the control parts fitted, separate from the motor supply', note: 'From the on-board buck converter, set by two resistors' },
  { k: 'Hand-solderable', v: 'Through-hole parts and socketed modules', note: 'You build it with an iron. The one exception is a large inductor with big pads, which is still easy to hand-solder' },
]

// Hardware facts from the v1.3 design reference. Nothing here is a measured performance figure.
export const specs = [
  { k: 'Power input', v: '12–24 V DC', note: 'one input; every other rail is made on the board. Stay below about 26 V. Fit an inline fuse: there is no reverse-polarity protection' },
  { k: 'Input protection', v: 'TVS diode, power in and out terminals', note: 'the TVS limits surges but is not reverse-polarity protection' },
  { k: 'Stepper', v: 'NEMA 17 class', note: 'BIGTREETECH TMC2209 V1.2 or MKS TMC2209 V2.0 driver module' },
  { k: 'Servos', v: '3 outputs for servos or ESCs', note: 'ESCs need their own supply. MG996R in SixEyes, fitted on the Elbow board only there; whether a standalone board ships with them fitted is TBC' },
  { k: 'Microcontroller', v: 'ESP32-C6 Super Mini', note: 'plugged into sockets, so it can be replaced or reflashed; its USB-C is used for flashing' },
  { k: 'Encoder', v: 'AS5600 magnetic, 12-bit', note: 'module on the back of the board, behind the motor shaft magnet. Tested and working on a motor' },
  { k: 'Bus', v: 'CAN via MCP2562', note: '1 Mbps; 120 Ω termination fitted on the two end boards only' },
  { k: 'Servo rail', v: 'XL4016 buck from the input', note: '6.42 V as built; set by resistors. A 5 V LDO (LM2940) feeds the CAN chip and microcontroller from this rail, so keep it at 6–8 V when those are fitted' },
  { k: 'Construction', v: 'Through-hole and socketed modules', note: 'parts from LCSC; boards from JLCPCB. One exception: the 22 µH inductor is surface-mount, but large with big pads, so it hand-solders' },
  { k: 'Size', v: '52 × 60 mm', note: 'v1.3, from the design reference' },
  { k: 'Current limit', v: 'TBC', note: 'depends on the driver module and cooling; not yet measured on this board' },
]

// Who it is for. Written as intent, not as testimonials.
export const audiences = [
  { who: 'Competition robot teams', why: 'Many steppers and servos, one wiring style. One board per mechanism, chained on CAN.' },
  { who: 'School and club projects', why: 'Hand-solderable, so a student can build the controller as well as use it.' },
  { who: 'Makers', why: 'A closed-loop stepper node with open hardware and firmware that you can change.' },
]

// What is confirmed. `done` only for things the team has seen working.
export const status = [
  { part: 'Board built', level: 'done', note: 'The Universal Joint PCB has been built and powered.' },
  { part: 'Stepper drive', level: 'done', note: 'The steppers play Mary Had a Little Lamb from the board.' },
  { part: 'CAN daisy chain', level: 'done', note: 'Tested on the bench with 12 V and 24 V inputs. Chains longer than four boards not tried.' },
  { part: 'Bluetooth control', level: 'done', note: 'Tested on the bench with 12 V and 24 V inputs.' },
  { part: 'Closed-loop stepper control', level: 'done', note: 'Tested on the bench with 12 V and 24 V inputs.' },
  { part: 'Adjustable servo supply', level: 'done', note: 'Tested on the bench with 12 V and 24 V inputs. Output range beyond what is tested is TBC.' },
  { part: 'Buck converter on its own', level: 'done', note: 'Tested with 12 V and 24 V inputs. The output range is a recommendation, not yet measured as a limit.' },
  { part: 'Standalone repo and docs', level: 'wip', note: 'The Actua repository is public. Its own documentation is still being written up.' },
] as const

// The build page. Steps follow the SixEyes "Build the PCB" guide (the same board, v1.3). That guide is still marked draft in the SixEyes repo.
export const build = {
  guide: '/actua/build/solder',
  flash: 'https://github.com/studiosanka/actua/blob/main/docs/03-flash-the-firmware.md',
  bom: 'https://github.com/studiosanka/sixeyes/blob/main/hardware/pcb/bom/v1.3_BOM_LCSC.csv',
  schematic: 'https://github.com/studiosanka/sixeyes/blob/main/hardware/pcb/drawings/SXE-PCB-v1.3-SCH.pdf',
  tools: [
    'Soldering iron with a fine tip, and solder',
    'Tweezers and flush cutters',
    'Multimeter, magnifying glass and safety glasses',
    'A bench supply with a current limit set to 1 A, or an inline 3 A slow-blow fuse in the power lead',
  ],
  parts: [
    'The bare PCB, from JLCPCB',
    'The LCSC parts in the v1.3 bill of materials',
    'ESP32-C6 Super Mini',
    'TMC2209 driver module: BIGTREETECH V1.2 or MKS V2.0 only',
    'AS5600 encoder module',
    'The magnet that comes with the AS5600 goes on the rear shaft of your motor',
  ],
  cost: 'About S$31 per board for five, S$30 each for twenty, everything new and before shipping. Motors, servos and the power supply are extra. Estimate from an October 2026 price survey.',
  steps: [
    { n: 1, t: 'The inductor first', b: 'It is the only surface-mount part. It is large with big pads, and it needs room, so it goes on before everything else.' },
    { n: 2, t: 'Encoder header pins', b: 'On the back of the board. The module itself goes on last.' },
    { n: 3, t: 'The front, small to tall', b: 'Small parts and the CAN chip, then the buck converter, regulator and big diode, then the electrolytic capacitors, then headers and sockets, then terminals, then the encoder module.' },
    { n: 4, t: 'Check everything', b: 'Look at every polarity and every joint. With the power off, check for no short between the power input and ground, and between 5 V and ground.' },
    { n: 5, t: 'Plug in the modules', b: 'The driver module must be the right way round, with its EN pin at the EN marker. A module fitted backwards is destroyed when you power it.' },
    { n: 6, t: 'First power-up', b: 'Use a current limit or a fuse. Measure the rails, switch off, and wait 30 seconds before you touch the board.' },
  ],
  differences: [
    'Fit the 120 Ω CAN termination resistor (RCN1) on the two boards at the ends of the chain only.',
    'Fit the servo headers (J1–J3) and their 1 kΩ resistors (RSV1–RSV3) only on boards that drive servos.',
    'The servo voltage follows Vout = 1.25 × (1 + R2 / R1). The guide builds it for 6.42 V. Keep it at 6–8 V when the microcontroller and CAN chip are fitted.',
  ],
}

// Power page: feedback resistor R2 for a given output (R1 is fixed at 1.5 kΩ, Vout = 1.25 × (1 + R2 / R1), 1% resistors).
export const servoVoltage = [
  { out: '3.3 V', r2: '2.49 kΩ', result: '3.33 V', use: 'Buck only' },
  { out: '5 V', r2: '4.53 kΩ', result: '5.03 V', use: 'Buck only: too low for the 5 V regulator when the microcontroller is fitted' },
  { out: '6 V', r2: '5.76 kΩ', result: '6.05 V', use: 'Servos, with the control parts fitted' },
  { out: '6.42 V', r2: '6.2 kΩ', result: '6.42 V', use: 'As built (v1.3)' },
  { out: '7 V', r2: '6.98 kΩ', result: '7.07 V', use: 'Servos, with the control parts fitted' },
  { out: '8 V', r2: '8.06 kΩ', result: '7.99 V', use: 'Top of the range with the control parts fitted' },
  { out: '9 V', r2: '9.31 kΩ', result: '9.01 V', use: 'Buck only (12 V input or higher)' },
  { out: '12 V', r2: '12.9 kΩ', result: '11.98 V', use: 'Buck only, 24 V input. Not possible from 12 V in' },
]

// Control page. From studiosanka/actua: firmware/actua_core (HANDOFF.md and src/app/main.cpp), firmware 0.3.0.
// CAN, Bluetooth and closed loop were bench tested with separate test firmware that is not in that repo.
export const control = {
  version: '0.3.0',
  source: 'https://github.com/studiosanka/actua/tree/main/firmware/actua_core',
  main: 'https://github.com/studiosanka/actua/blob/main/firmware/actua_core/src/app/main.cpp',
  flash: 'https://github.com/studiosanka/actua/blob/main/docs/03-flash-the-firmware.md',
  reference: 'https://github.com/studiosanka/actua/blob/main/docs/reference/v1.3_PCB_Design_Reference.md',
  boot: [
    'The driver is disabled and the servo and ESC pins send no pulses.',
    'The motor only enables if the TMC2209 answers over its serial link and no fault is latched.',
  ],
  roles: 'One firmware image for every board. The node ID is stored on the board and set from the control page, never compiled in.',
  loop: 'Every board carries an AS5600 encoder (12-bit, about 0.09° per count on the motor shaft), tested on the bench. The published firmware drives the stepper open loop and does not read the encoder yet.',
  can: 'CAN at 1 Mbps through an MCP2562 transceiver. Boards are chained with in and out terminals, and the two end boards carry the 120 Ω termination resistor. Bench tested; the published firmware does not use CAN yet.',
  usb: 'The Super Mini\'s USB-C port shows up on the computer as a serial port. The published firmware takes commands over it, and comes with a browser page (Chrome or Edge) to control a board, graph it and flash it.',
  ble: 'Each board has Bluetooth LE and Wi-Fi radios built into the ESP32-C6. Bluetooth control has been tested on the bench. The published firmware uses neither yet: it talks over USB only.',
  servos: 'Three outputs, each a servo or an ESC. PWM only, with no position feedback, and a 1 kΩ series resistor on each signal line. An ESC takes signal and ground from the header and its power from its own red and black supply. The ESC modes are not tested on hardware yet.',
  stop: 'The BOOT button on a board is a software stop, not yet tested in the published firmware. A real emergency stop must be a switch or plug in the power lead.',
  // The defaults people are most likely to change, copied from main.cpp. Update when the firmware changes.
  defaults: `static uint16_t g_motor_ma = 500;       // low, for first power-up
static uint8_t g_hold_pct = 30;
static uint16_t g_microsteps = 16;
static uint8_t g_stealth = 0;

static float g_gear = 1.0f;             // motor turns per output turn
static uint8_t g_invert = 0;
static float g_vmax_dps = 90.0f, g_accel_dps2 = 360.0f;

static uint16_t g_timeout_ms = 3000;    // stop if the host goes quiet

static uint16_t g_out_freq = 50, g_servo_min = 500, g_servo_max = 2500,
                g_esc_min = 1000, g_esc_max = 2000, g_esc_arm = 2000;`,
}

// Build stages for /actua/build. Each has a hand-adapted guide in src/content/actua/. Flashing uses the SixEyes guide.
export const stages = [
  { slug: 'order', n: 1, verb: 'Order', title: 'Order the parts', doc: 'order', time: 'TBC', difficulty: 1,
    tools: ['A web browser', 'A payment card'], parts: ['PCB from JLCPCB', 'LCSC parts (BOM v1.3)', 'ESP32-C6 Super Mini', 'TMC2209 module', 'AS5600 module'] },
  { slug: 'solder', n: 2, verb: 'Solder', title: 'Build the board', doc: 'solder', time: 'TBC', difficulty: 2,
    tools: ['Soldering iron', 'Multimeter', 'Safety glasses', 'Flush cutters', 'Tweezers'], parts: ['Actua board', 'ESP32-C6 Super Mini', 'TMC2209 module', 'AS5600 module'] },
] as const
export const buildNext = { label: 'Flash the firmware', href: build.flash }
export const youllNeed = 'a soldering iron and some patience.'
