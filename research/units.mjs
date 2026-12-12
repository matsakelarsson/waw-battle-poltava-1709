// The units and people of battle.yaml and their tracks from the evening of 7
// July to the evening of 8 July 1709 (Gregorian), from notes/forces.md §§ 3-7
// (who, how many, how wide), notes/people.md (who rode with whom, and what
// befell them), notes/chronology.md (B1-B25) and notes/time-of-day.md (the
// clock, local mean time). Where a unit stood between the moments the sources
// tell is a sketch; most of the day's positions are.
//
// Every place is given in metres east (x) and north (y) of the third of the
// six transverse redoubts (the 1909 marker, rebuilt in 2008-09; topography.md
// 2.4). Times are "HH:MM" on 8 July, or "pHH:MM" on the evening of 7 July.
//
// Run by assemble.mjs; prints JSON { units, people } of YAML text, and warns
// on stderr of a track out of time order or a point in the river.
import { readFileSync } from 'node:fs';
import { kx, ky } from './dem.mjs';

const warn = (m) => process.stderr.write(m + '\n');
const minutes = (s) => { const p = s.startsWith('p'), [h, m] = s.replace('p', '').split(':'); return +h * 60 + +m - (p ? 1440 : 0); };
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
const stamp = (m) => (m < 0 ? `1709-07-07T${hhmm(m + 1440)}` : `1709-07-08T${hhmm(m)}`);
const O = [34.54223, 49.62854];
const LL = ([x, y]) => [O[0] + x / kx, O[1] + y / ky];
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const bearing = (a, b) => ((Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI + 360) % 360;
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];

// ---- Places (metres from transverse redoubt 3; topography.md 2.3-2.9).
const T = [[-453, 177], [-229, 91], [0, 0], [230, -83], [460, -171], [693, -256]];   // transverse redoubts 1-6, west to east
const L = { 1: [-78, -182], 2: [-144, -377], 3: [-216, -566], 4: [-289, -759] };       // forward redoubts, 1 by the line, 4 farthest south
const CAMP_SW = [1572, 612];
const GUARDS_REDOUBT = [2507, -4510];
const FORTRESS = [1752, -5150];
const MONASTERY = [2510, -3657];
const PUSHKARIVKA = [-3381, -5390];
const BAGGAGE = [-3910, -6062];
const YAKOVTSY_POST = [2210, -230];
const TACHTAULOVO = [-1060, 3780];

// ---- Units. pts: [time, [x, y], facing (null: the way it moves), frontage, depth, state, note?, strength?].
// A frontage or depth left null carries the last one on.
const units = [];
const U = (id, side, name, short, type, echelon, strength, commander, pts) => { const u = { id, side, name, short, type, echelon, strength, commander, pts }; units.push(u); return u; };
const unit = (id) => units.find((u) => u.id === id);

// Battalions in line 8-10 m deep, men ÷ 4 m wide; in column 30 m wide and 45 m a battalion (forces.md § 5).
const BN_DEPTH = 10;

// ======================= Swedes =======================
// The infantry in its four columns (forces.md 3.2): west to east, the 1st (left) to the 4th (right). Units in each, head first, with battalions and men.
const COLS = [
  [['se-narke-1', 1], ['se-jonkoping', 1], ['se-narke-2', 1], ['se-vastmanland', 2]],
  [['se-vasterbotten', 2], ['se-uppland', 2], ['se-ostergotland', 1]],
  [['se-lg-23', 2], ['se-dalarna', 2]],
  [['se-lg-1', 1], ['se-lg-gren', 1], ['se-kalmar', 1], ['se-skaraborg', 1]],
];
/** Each unit's centre in its column, `head` the column's head, facing north: [x, y, depth]. */
const inColumn = (c, head) => { const out = {}; let back = 0; for (const [id, n] of COLS[c]) { const d = 45 * n; out[id] = [head[0], head[1] - back - d / 2, d]; back += d + 10; } return out; };
const ASSEMBLY = [[-800, -2550], [-600, -2550], [-400, -2550], [-200, -2550]];   // west of Pavlenki (topography.md 2.8)
const HALT = [[-700, -1360], [-500, -1360], [-300, -1360], [-100, -1360]];        // 600 m short of the forward redoubts (Artamonov pp. 387-388)
const colPts = {};
COLS.forEach((col, c) => { const a = inColumn(c, ASSEMBLY[c]), h = inColumn(c, HALT[c]); for (const [id] of col) colPts[id] = [
  ['p20:30', a[id], 0, 30, a[id][2], 'formed'], ['01:00', a[id], 0, 30, a[id][2], 'formed'], ['02:30', h[id], 0, 30, h[id][2], 'formed'], ['03:55', h[id], 0, 30, h[id][2], 'formed']]; });

// The final line (B15), right (south) to left (north), facing east; 75 paces (about 55 m) between battalions (Tisensten).
const XS = 150;                    // where the line formed, west of the field
const XR = 1020;                   // the Russian first line once it had come forward
const CONTACT = XR - BN_DEPTH - 2; // a Swedish battalion against it
const SW_LINE = [['se-lg-1', 105], ['se-lg-gren', 105], ['se-skaraborg', 115], ['se-kalmar', 115], ['se-lg-23', 200], ['se-uppland', 160], ['se-ostergotland', 90], ['se-narke-2', 130]];
const SL = {}; { let y = 1150; for (const [id, w] of SW_LINE) { SL[id] = { y: y + w / 2, w }; y += w + 55; } }
const sl = (id, x) => [x, SL[id].y];

// Where the Swedes gathered after the redoubts, in the Pobyvanka hollow by the Budyshchi wood (B11), each unit's place.
const HOLLOW = {
  'se-lg-1': [380, 2700], 'se-lg-gren': [500, 2700], 'se-skaraborg': [620, 2700], 'se-kalmar': [740, 2700], 'se-lg-23': [440, 2800], 'se-uppland': [640, 2800],
  'se-ostergotland': [250, 2900], 'se-narke-2': [420, 2930], 'se-vastmanland': [600, 2950],
  'se-livreg': [100, 3110], 'se-horn': [520, 3120], 'se-taube': [850, 3120], 'se-nyland': [150, 2450], 'se-ducker': [-60, 2950], 'se-hamilton': [-250, 3080],
};

/** A Swedish infantry unit: its column points, then its own. */
function swInf(id, name, short, men, cmd, pts) { U(id, 'se', name, short, 'infantry', 'battalion', men, cmd, [...colPts[id], ...pts]); }
const line = (id, t, x, state = 'formed', note, strength) => [t, sl(id, x), 90, SL[id].w, BN_DEPTH, state, note, strength];

// ---- The 4th column (right; Lagercrona, with Lewenhaupt and the Guard) past the forward redoubts to the east, at the camp's south corner (B6, B9), then the final line.
// Lewenhaupt's line before the camp's south-west corner, facing it, among the gully and the orchards (B9).
const LEW = {}; { const C = [1420, 470], ax = [Math.sin((135 * Math.PI) / 180), Math.cos((135 * Math.PI) / 180)]; let s = 380;   // from the south-east end, right to left
  for (const [id, w] of [['se-lg-1', 105], ['se-lg-gren', 105], ['se-lg-23', 200], ['se-kalmar', 115], ['se-skaraborg', 115]]) { s -= w / 2; LEW[id] = [C[0] + ax[0] * s, C[1] + ax[1] * s]; s -= w / 2 + 30; } }
/** A unit `back` metres behind the head of a column at `head`, coming from `from`. */
const inFile = (head, from, back) => { const d = dist(from, head) || 1; return [head[0] - ((head[0] - from[0]) / d) * back, head[1] - ((head[1] - from[1]) / d) * back]; };
const RC = [[-100, -1360], [-60, -1000], [200, -650], [345, -127], [700, 120]];   // the 4th column's road: past the forward redoubts to the east, between transverse redoubts 4 and 5
const rightCol = (id, i, fr) => [
  ['04:10', inFile(RC[1], RC[0], i), 0, 30, null, 'moving'],
  ['04:30', inFile(RC[2], RC[1], i), 20, 30, null, 'moving'],
  ['04:50', inFile(RC[3], RC[2], i), 20, 30, null, 'moving'],
  ['05:10', inFile(RC[4], RC[3], i), 45, 30, null, 'moving'],
  ['05:25', LEW[id], 45, fr, BN_DEPTH, 'engaged', 'Within 30 sazhens of the camp\'s corner, under its guns (Peter\'s Journal)'],
  ['05:50', LEW[id], 45, fr, BN_DEPTH, 'engaged'],
  ['06:05', add(LEW[id], [-350, 250]), 315, 30, null, 'moving'],
  ['06:30', inFile([500, 1600], [800, 900], i), 345, 30, null, 'moving'],
  ['06:50', HOLLOW[id], 90, fr, BN_DEPTH, 'formed'],
  ['08:00', HOLLOW[id], 90, fr, BN_DEPTH, 'formed'],
  ['08:08', sl(id, XS), 90, SL[id].w, BN_DEPTH, 'moving'],
];
swInf('se-lg-1', 'Life Guard, 1st battalion', 'Guard I', 450, 'lewenhaupt', [
  ...rightCol('se-lg-1', 0, 105),
  line('se-lg-1', '08:10', XS),
  line('se-lg-1', '08:25', CONTACT, 'engaged', 'Closes to 30-40 paces under canister before its first volley (Tisensten)'),
  line('se-lg-1', '08:32', CONTACT + 40, 'engaged', 'Takes the guns before it'),
  line('se-lg-1', '08:55', CONTACT + 30, 'engaged', null, 120),
  ['09:02', [CONTACT - 80, SL['se-lg-1'].y - 20], 260, 60, 20, 'routed', 'Surrounded on both wings and the rear; a remnant breaks out', 60],
  ['09:30', [-300, 700], null, 60, 20, 'routed'],
  ['10:30', [-1900, -2300], null, 60, 20, 'routed'],
  ['12:30', [-3050, -4950], 0, 60, 20, 'formed', 'At the baggage', 60],
  ['19:30', [-3050, -4950], 0, 60, 20, 'formed'],
  ['20:30', [-3500, -6650], 180, 60, 20, 'gone', 'South along the Vorskla toward Perevolochna'],
]);
swInf('se-lg-gren', 'Life Guard, grenadier battalion', 'Guard gren.', 450, 'lewenhaupt', [
  ...rightCol('se-lg-gren', 55, 105),
  line('se-lg-gren', '08:10', XS),
  line('se-lg-gren', '08:25', CONTACT, 'engaged'),
  line('se-lg-gren', '08:32', CONTACT + 40, 'engaged'),
  line('se-lg-gren', '08:55', CONTACT + 25, 'engaged', null, 100),
  ['09:00', sl('se-lg-gren', CONTACT + 25), 90, 105, BN_DEPTH, 'destroyed', 'Cut down where it stood', 0],
]);
swInf('se-kalmar', 'Kalmar regiment', 'Kalmar', 500, 'lagercrona', [
  ...rightCol('se-kalmar', 210, 115),
  line('se-kalmar', '08:10', XS),
  line('se-kalmar', '08:25', CONTACT, 'engaged'),
  line('se-kalmar', '08:32', CONTACT + 25, 'engaged'),
  line('se-kalmar', '08:55', CONTACT + 10, 'engaged', 'Colonel Ranck killed', 80),
  ['09:00', sl('se-kalmar', CONTACT + 10), 90, 115, BN_DEPTH, 'destroyed', null, 0],
]);
swInf('se-skaraborg', 'Skaraborg regiment', 'Skaraborg', 500, 'lagercrona', [
  ...rightCol('se-skaraborg', 265, 115),
  line('se-skaraborg', '08:10', XS),
  line('se-skaraborg', '08:25', CONTACT, 'engaged'),
  line('se-skaraborg', '08:32', CONTACT + 30, 'engaged'),
  line('se-skaraborg', '08:55', CONTACT + 15, 'engaged', 'The Pskov regiment takes five of its colours', 60),
  ['09:00', sl('se-skaraborg', CONTACT + 15), 90, 115, BN_DEPTH, 'destroyed', 'Destroyed; Colonel Ulfsparre killed', 0],
]);

// ---- The 3rd column (Roos): the Guard's 2nd and 3rd battalions leave it for the 4th at the forward redoubts (B7).
swInf('se-lg-23', 'Life Guard, 2nd and 3rd battalions', 'Guard II-III', 900, 'lewenhaupt', [
  ['04:05', [-270, -1120], 0, 30, 90, 'moving'],
  ['04:25', [0, -900], 45, 30, 90, 'moving', 'Ordered by Posse to leave Roos and join the 4th column'],
  ...rightCol('se-lg-23', 133, 200).slice(1),
  line('se-lg-23', '08:10', XS),
  line('se-lg-23', '08:25', CONTACT, 'engaged', 'Gyllenstierna\'s battalion takes the guns and gets into the enemy\'s rear with pike and bayonet (Tisensten)'),
  line('se-lg-23', '08:31', XR + 70, 'engaged', 'Through the Novgorod regiment\'s 1st battalion'),
  line('se-lg-23', '08:40', XR + 40, 'engaged', null, 400),
  line('se-lg-23', '08:57', XR + 20, 'engaged', null, 150),
  ['09:00', sl('se-lg-23', XR + 20), 90, 200, BN_DEPTH, 'destroyed', 'Surrounded; Major Gyllenstierna and Captain Mannersvärd killed; the Narva regiment takes five Guard colours', 0],
]);
// Roos's battalions: the two forward redoubts, the third that would not fall, the wood, Rentzel's attack, the flight to the Guards' redoubt and the surrender (B6, B7, B12, B13).
const WOOD_EDGE = [400, -780];                   // by the point of the Yakovtsi wood nearest the third redoubt
/** A place in Roos's line at the wood's edge, s metres to the right (north-north-east) of its middle; facing the redoubts. */
const roosAt = (s) => [WOOD_EDGE[0] + Math.sin((20 * Math.PI) / 180) * s, WOOD_EDGE[1] + Math.cos((20 * Math.PI) / 180) * s];
const roosFlight = (k) => [                      // k: 0-3, the unit's place in the column of flight
  ['07:12', add(roosAt(-170 + k * 90), [-40, 0]), 200, 50, 30, 'routed'],
  ['07:40', add([400, -1800], [k * 60, -k * 60]), null, 50, 30, 'routed', 'Driven back to where they had broken up in the night'],
  ['08:15', add([1500, -3000], [k * 60, -k * 60]), null, 50, 30, 'routed', 'Up to the height where the king had his quarters'],
  ['08:45', add([2380, -3850], [k * 30, -k * 70]), null, 50, 30, 'routed', 'Past the monastery, its church bricked up'],
];
/** One side of Roos's square in the Guards' redoubt: 0 north, 1 east, 2 south, 3 west. */
const square = (k) => { const a = [0, 90, 180, 270][k], r = 40; return [add(GUARDS_REDOUBT, [r * Math.sin((a * Math.PI) / 180), r * Math.cos((a * Math.PI) / 180)]), a]; };
const roosEnd = (k, men) => [
  ['09:00', square(k)[0], square(k)[1], 60, 8, 'engaged', 'In the Guards\' redoubt by the Vorskla'],
  ['09:10', square(k)[0], square(k)[1], 60, 8, 'formed', 'Rentzel offers terms; Roos asks for two hours', men],
  ['11:05', square(k)[0], square(k)[1], 60, 8, 'formed'],
  ['11:10', square(k)[0], square(k)[1], 60, 8, 'destroyed', 'Surrendered to Rentzel; about 400 left of the six battalions', 0],
];
swInf('se-dalarna', 'Dalarna regiment', 'Dalarna', 1100, 'roos', [
  ['04:05', add(L[4], [40, -55]), 20, 140, BN_DEPTH, 'engaged', 'With Västerbotten storms the nearest redoubt'],
  ['04:15', add(L[4], [40, -40]), 20, 140, BN_DEPTH, 'engaged'],
  ['04:20', add(L[3], [10, -55]), 20, 140, BN_DEPTH, 'engaged', 'Takes the second "with much greater trouble and loss" (Roos)'],
  ['04:30', add(L[3], [10, -40]), 20, 140, BN_DEPTH, 'engaged', null, 850],
  ['04:40', add(L[2], [0, -60]), 20, 120, BN_DEPTH, 'engaged', 'Against the great redoubt: three assaults, every man who reaches the rampart killed (Roos)'],
  ['05:45', add(L[2], [0, -60]), 20, 120, BN_DEPTH, 'engaged', 'Of 21 captains only 4 unhurt (Roos)', 450],
  ['06:00', roosAt(-50), 290, 120, BN_DEPTH, 'formed', 'Draws aside to the nearest point of wood; the wounded crawl after'],
  ['07:00', roosAt(-50), 290, 120, BN_DEPTH, 'engaged', 'Rentzel\'s line comes from the camp; salvoes, then "swords and bayonets"'],
  ...roosFlight(0), ...roosEnd(0, 200),
]);
swInf('se-vasterbotten', 'Västerbotten regiment', 'Västerbotten', 600, 'stackelberg', [
  ['04:05', add(L[4], [-90, -60]), 20, 150, BN_DEPTH, 'engaged', 'Takes the nearest redoubt "in the march" (Gyllenkrok\'s plan)'],
  ['04:15', add(L[4], [-90, -60]), 20, 150, BN_DEPTH, 'engaged'],
  ['04:30', add(L[3], [-120, -80]), 20, 80, BN_DEPTH, 'formed', 'Its two battalions merged into one', 350],
  ['04:45', add(L[2], [-130, -110]), 20, 80, BN_DEPTH, 'engaged'],
  ['05:45', add(L[2], [-130, -110]), 20, 80, BN_DEPTH, 'engaged', null, 250],
  ['06:00', roosAt(130), 290, 80, BN_DEPTH, 'formed'],
  ['07:00', roosAt(130), 290, 80, BN_DEPTH, 'engaged'],
  ...roosFlight(1), ...roosEnd(1, 80),
]);
swInf('se-jonkoping', 'Jönköping regiment', 'Jönköping', 300, 'roos', [
  ['04:15', [-560, -1000], 30, 30, 45, 'moving'],
  ['04:40', add(L[2], [110, -50]), 340, 75, BN_DEPTH, 'engaged', 'Joins Roos at the great redoubt; Colonel Buchwaldt killed'],
  ['05:45', add(L[2], [110, -50]), 340, 75, BN_DEPTH, 'engaged', null, 150],
  ['06:00', roosAt(50), 290, 60, BN_DEPTH, 'formed'],
  ['07:00', roosAt(50), 290, 60, BN_DEPTH, 'engaged'],
  ...roosFlight(2), ...roosEnd(2, 60),
]);
swInf('se-narke-1', 'Närke-Värmland regiment, 1st battalion', 'Närke I', 600, 'roos', [
  ['04:15', [-600, -900], 30, 30, 45, 'moving'],
  ['04:40', add(L[2], [-110, -20]), 50, 150, BN_DEPTH, 'engaged', 'With Roos at the great redoubt'],
  ['05:45', add(L[2], [-110, -20]), 50, 150, BN_DEPTH, 'engaged', null, 300],
  ['06:00', roosAt(-170), 290, 100, BN_DEPTH, 'formed', 'Its left in "a little hazel wood" (Roos)'],
  ['07:00', roosAt(-170), 290, 100, BN_DEPTH, 'engaged'],
  ...roosFlight(3), ...roosEnd(3, 100),
]);

// ---- The 2nd column: Uppland and Östergötland west of the forward redoubts, through the transverse line between redoubts 2 and 3 (B6).
const leftInf = (id, x0, at, fr, after) => [
  ['04:15', [x0, -900], 0, 30, null, 'moving'],
  ['04:40', add(at, [-60, -200]), 15, 30, null, 'moving'],
  ['04:48', at, 15, fr, BN_DEPTH, 'engaged', 'Fights at a transverse redoubt (sv Wikipedia has Uppland and Östergötland take one; the Russian accounts deny any but two fell)'],
  ['05:00', at, 15, fr, BN_DEPTH, 'engaged'],
  ['05:20', after, 30, fr, BN_DEPTH, 'formed'],
  ['05:50', after, 30, fr, BN_DEPTH, 'formed'],
  ['06:30', HOLLOW[id], 90, fr, BN_DEPTH, 'formed'],
  ['08:00', HOLLOW[id], 90, fr, BN_DEPTH, 'formed'],
  ['08:08', sl(id, XS), 90, SL[id].w, BN_DEPTH, 'moving'],
];
swInf('se-uppland', 'Uppland regiment', 'Uppland', 690, 'stackelberg', [
  ...leftInf('se-uppland', -480, [-60, -75], 170, [180, 600]),
  line('se-uppland', '08:10', XS),
  line('se-uppland', '08:25', CONTACT, 'engaged'),
  line('se-uppland', '08:32', CONTACT + 20, 'engaged', 'Drives the enemy back and takes guns'),
  line('se-uppland', '08:55', CONTACT - 20, 'engaged', 'Taken in flank and rear through the gaps', 100),
  ['09:00', sl('se-uppland', CONTACT - 20), 90, 160, BN_DEPTH, 'destroyed', 'The Upplanders lie "in a heap, one upon another" (Tisensten); Colonel Stiernhöök killed', 0],
]);
swInf('se-ostergotland', 'Östergötland regiment', 'Östergötland', 380, 'appelgren', [
  ...leftInf('se-ostergotland', -560, [-180, 15], 95, [420, 600]),
  line('se-ostergotland', '08:10', XS),
  line('se-ostergotland', '08:25', 700, 'moving', 'Lags behind the right'),
  line('se-ostergotland', '08:31', 820, 'engaged', '"I am being ringed in by this long enemy line" (Appelgren to Gyllenkrok)'),
  ['08:38', sl('se-ostergotland', 700), 270, 90, 20, 'routed', null, 200],
  ['09:00', [-250, 2350], null, 70, 30, 'routed'],
  ['10:30', [-2100, -1500], null, 70, 30, 'routed'],
  ['12:20', [-3200, -4700], 0, 70, 30, 'formed', 'At the baggage', 120],
  ['19:30', [-3200, -4700], 0, 70, 30, 'formed'],
  ['20:30', [-3600, -6600], 180, 70, 30, 'gone'],
]);

// ---- The 1st column (left): Närke-Värmland's 2nd battalion, and Västmanland, which Sparre took back to look for Roos (B11).
swInf('se-narke-2', 'Närke-Värmland regiment, 2nd battalion', 'Närke II', 600, 'gyllenkrok', [
  ['04:15', [-650, -950], 0, 30, null, 'moving'],
  ['04:45', [-360, 120], 15, 30, null, 'moving'],                           // between transverse redoubts 1 and 2
  ['05:20', [20, 720], 30, 150, BN_DEPTH, 'formed'],
  ['05:50', [20, 720], 30, 150, BN_DEPTH, 'formed'],
  ['06:30', HOLLOW['se-narke-2'], 90, 150, BN_DEPTH, 'formed', 'Gyllenkrok leads it over the little marsh and drives Cossacks out of the orchards'],
  ['08:00', HOLLOW['se-narke-2'], 90, 150, BN_DEPTH, 'formed'],
  ['08:08', sl('se-narke-2', XS), 90, 130, BN_DEPTH, 'moving'],
  line('se-narke-2', '08:10', XS),
  line('se-narke-2', '08:25', 680, 'moving', 'Lags behind the right'),
  line('se-narke-2', '08:31', 800, 'engaged', 'Colonel Wrangel killed'),
  ['08:37', sl('se-narke-2', 650), 270, 130, 20, 'routed', null, 300],
  ['09:00', [-200, 2500], null, 80, 30, 'routed'],
  ['10:30', [-1700, -1300], null, 80, 30, 'routed'],
  ['12:20', [-2900, -4700], 0, 80, 30, 'formed', 'At the baggage', 180],
  ['19:30', [-2900, -4700], 0, 80, 30, 'formed'],
  ['20:30', [-3300, -6600], 180, 80, 30, 'gone'],
]);
swInf('se-vastmanland', 'Västmanland regiment', 'Västmanland', 1100, 'sparre', [
  ['04:15', [-780, -950], 0, 30, null, 'moving'],
  ['04:40', [-650, -40], 30, 30, null, 'moving'],
  ['04:48', add(T[0], [-60, -60]), 45, 140, BN_DEPTH, 'engaged', 'Fights at the westernmost redoubt (sv Wikipedia has it taken)'],
  ['05:00', add(T[0], [-60, -60]), 45, 140, BN_DEPTH, 'engaged'],
  ['05:20', [120, 880], 30, 280, BN_DEPTH, 'formed'],
  ['05:50', [120, 880], 30, 280, BN_DEPTH, 'formed'],
  ['06:30', HOLLOW['se-vastmanland'], 90, 280, BN_DEPTH, 'formed'],
  ['06:45', HOLLOW['se-vastmanland'], 180, 30, 90, 'formed', 'Sent back with Hielm\'s dragoons to find Roos'],
  ['07:20', [-250, 900], 200, 30, 90, 'moving'],
  ['07:32', [-341, 134], 190, 30, 90, 'moving', 'Back through the redoubts under fire'],
  ['07:42', [-400, -300], 180, 30, 90, 'moving', 'Roos is gone'],
  ['07:52', [-450, -500], 180, 30, 90, 'moving'],
  ['08:00', [-450, -500], 0, 30, 90, 'formed'],
  ['08:15', [-341, 134], 10, 30, 90, 'moving'],
  ['08:42', [120, 2700], 90, 280, BN_DEPTH, 'formed', 'Back too late, on the left of the line'],
  ['08:48', [450, 2700], 90, 280, BN_DEPTH, 'engaged'],
  ['08:56', [250, 2650], 270, 200, 20, 'routed', 'About 30 surrender to Repnin\'s men', 500],
  ['09:20', [-650, 2300], null, 100, 30, 'routed'],
  ['10:40', [-2300, -1900], null, 100, 30, 'routed'],
  ['12:30', [-2700, -5000], 0, 100, 30, 'formed', 'At the baggage', 450],
  ['19:30', [-2700, -5000], 0, 100, 30, 'formed'],
  ['20:30', [-3100, -6650], 180, 100, 30, 'gone'],
]);

// ---- The cavalry, 109 squadrons in six columns (forces.md 3.3): the right wing behind the 4th column, the left behind the 1st.
// At the camp near Rybtsy in the evening, then to the assembly; at the halt in columns 40 m wide.
// Seven columns, west to east (the right wing's crossing behind the infantry's tails on the march).
const CAV = ['se-hamilton', 'se-ducker', 'se-livreg', 'se-horn', 'se-taube', 'se-nyland', 'se-hielm'];
const RIGHT = ['se-livreg', 'se-horn', 'se-taube', 'se-nyland', 'se-hielm'];
function swCav(id, name, short, type, sq, men, cmd, pts) {
  const i = CAV.indexOf(id), d = 20 * sq, head = (x, y) => [x, y - d / 2];
  const r = RIGHT.indexOf(id), halt = r >= 0 ? head(100 + r * 120, -1700) : head(-1150 + i * 120, -1700);
  U(id, 'se', name, short, type, 'regiment', men, cmd, [
    ['p20:30', head(-4300 + i * 120, -2600), 0, 40, d, 'formed'],
    ['p21:30', head(-4300 + i * 120, -2600), 0, 40, null, 'formed'],
    ['p23:00', head(-2200 + i * 120, -2900), 0, 40, null, 'formed'],
    ['01:00', head(-2200 + i * 120, -2900), 0, 40, null, 'formed'],
    ...(r >= 0 ? [['01:45', [-1100 - d / 2, -3100 - r * 60], 90, 40, null, 'moving']] : []),
    ['02:30', halt, 0, 40, null, 'formed'],
    ['03:55', halt, 0, 40, null, 'formed'],
    ...pts,
  ]);
}
// The right wing (Creutz): up the east of the forward redoubts, the fight north of the transverse line, the chase past the camp (B8), the hollow, the main battle's right (B18).
// First line the Life Regiment and Horn's; second Taube's and Nyland, with Hielm's beside them.
const cavRightMorning = (x, back, fr, sx) => [
  ['04:12', [x, -650 - back], 10, fr, 20, 'moving', 'The right wing comes up "trotting strongly" on the infantry\'s right (Gyllenkrok)'],
  ['04:20', [x + 60, -400 - back], 20, fr, 20, 'engaged', 'Sabres against Menshikov\'s dragoons in the passage between the redoubts'],
  ['04:55', [x + 120, 300 - back], 20, fr, 20, 'engaged'],
  ['05:15', [x + 300, 700 - back], 20, fr, 20, 'engaged', 'The Russian horse gives way'],
  ['05:35', [sx, 2350 - back], 0, fr, 20, 'moving', 'Chases past the camp toward the Great Ravine until Rehnskiöld calls it back'],
];
swCav('se-livreg', 'Life Regiment of Horse and the Life Dragoons', 'Livregementet', 'cavalry', 17, 1280, 'creutz', [
  ...cavRightMorning(250, 0, 300, 700),
  ['06:10', HOLLOW['se-livreg'], 90, 300, 20, 'formed'],
  ['08:00', HOLLOW['se-livreg'], 90, 300, 20, 'formed'],
  ['08:15', [0, 1000], 90, 200, 40, 'formed', 'On the right of the line, a good way behind the infantry'],
  ['08:35', [600, 950], 90, 200, 40, 'moving'],
  ['08:45', [880, 870], 120, 200, 40, 'engaged', 'Goes at the Russians closing round the Guards, meets canister and turns on Menshikov\'s dragoons'],
  ['09:05', [700, 950], 270, 200, 40, 'engaged', null, 900],
  ['09:12', [400, 850], 260, 160, 40, 'routed'],
  ['09:40', [-650, 50], null, 120, 40, 'routed'],
  ['10:50', [-1900, -2500], null, 120, 40, 'routed'],
  ['12:00', [-3100, -4550], 20, 160, 40, 'formed', 'Rallied at the baggage', 800],
  ['19:30', [-3100, -4550], 20, 160, 40, 'formed'],
  ['20:30', [-3700, -6650], 180, 40, 120, 'gone', 'The rearguard south along the Vorskla'],
]);
swCav('se-horn', 'Norra Skånska and Småland horse', 'N. Skånska, Småland', 'cavalry', 16, 1110, 'horn', [
  ...cavRightMorning(600, 0, 260, 1050),
  ['06:10', HOLLOW['se-horn'], 90, 260, 20, 'formed'],
  ['08:00', HOLLOW['se-horn'], 90, 260, 20, 'formed'],
  ['08:15', [0, 780], 90, 180, 40, 'formed'],
  ['08:35', [500, 720], 90, 180, 40, 'moving'],
  ['08:45', [800, 680], 110, 180, 40, 'engaged', 'Against Menshikov\'s dragoons'],
  ['09:05', [650, 720], 270, 180, 40, 'engaged', 'Colonel Horn taken', 800],
  ['09:12', [350, 650], 250, 150, 40, 'routed'],
  ['09:40', [-400, -450], null, 120, 40, 'routed'],
  ['10:50', [-1500, -3100], null, 120, 40, 'routed'],
  ['12:00', [-3350, -4400], 20, 150, 40, 'formed', 'At the baggage', 650],
  ['19:30', [-3350, -4400], 20, 150, 40, 'formed'],
  ['20:30', [-3900, -6600], 180, 40, 120, 'gone'],
]);
swCav('se-taube', 'Taube\'s dragoons and Södra Skånska horse', 'Taube', 'dragoons', 12, 830, 'taube', [
  ...cavRightMorning(300, 220, 220, 1350),
  ['06:10', HOLLOW['se-taube'], 90, 220, 20, 'formed'],
  ['08:00', HOLLOW['se-taube'], 90, 220, 20, 'formed'],
  ['08:15', [-200, 1000], 90, 150, 40, 'formed'],
  ['08:50', [-200, 1000], 90, 150, 40, 'formed', 'Rehnskiöld with what is left of Taube\'s and Dücker\'s men'],
  ['09:10', [-150, 1100], 270, 150, 40, 'routed', 'Colonel Taube taken', 600],
  ['09:40', [-1000, 600], null, 120, 40, 'routed'],
  ['10:50', [-2300, -2300], null, 120, 40, 'routed'],
  ['12:00', [-3550, -4700], 20, 150, 40, 'formed', 'At the baggage', 550],
  ['19:30', [-3550, -4700], 20, 150, 40, 'formed'],
  ['20:30', [-4100, -6700], 180, 40, 120, 'gone'],
]);
swCav('se-nyland', 'Nyland horse and Uppland three-man cavalry', 'Nyland', 'cavalry', 16, 945, 'torstensson', [
  ...cavRightMorning(650, 220, 260, 900).map((p, i) => (i === 4 ? ['05:35', [900, 1800], 0, 260, 20, 'moving'] : p)),
  ['06:10', HOLLOW['se-nyland'], 90, 260, 20, 'formed'],
  ['08:00', HOLLOW['se-nyland'], 90, 260, 20, 'formed'],
  ['08:15', [-200, 780], 90, 180, 40, 'formed'],
  ['08:38', [650, 1180], 70, 180, 40, 'moving'],
  ['08:46', [930, 1090], 60, 120, 40, 'engaged', 'Torstensson charges a square with two squadrons'],
  ['08:52', [880, 1060], 240, 120, 40, 'routed', 'Two squadrons destroyed; Colonel Torstensson killed', 600],
  ['09:20', [-100, 1100], null, 120, 40, 'routed'],
  ['10:40', [-1300, -2300], null, 120, 40, 'routed'],
  ['12:00', [-3000, -4100], 20, 150, 40, 'formed', 'At the baggage', 550],
  ['19:30', [-3000, -4100], 20, 150, 40, 'formed'],
  ['20:30', [-3300, -6750], 180, 40, 120, 'gone'],
]);
swCav('se-hielm', 'Hielm\'s dragoons', 'Hielm', 'dragoons', 8, 560, 'sparre', [
  ...cavRightMorning(950, 110, 200, 1450).map((p, i) => (i === 4 ? ['05:35', [1150, 1500], 0, 200, 20, 'moving'] : p)),
  ['06:20', [800, 3000], 120, 200, 20, 'formed'],
  ['06:45', [800, 3000], 180, 40, 160, 'formed', 'Sent back with Västmanland to find Roos'],
  ['07:20', [-150, 1150], 200, 40, 160, 'moving'],
  ['07:37', [-341, 134], 190, 40, 160, 'moving'],
  ['07:47', [-650, -250], 220, 40, 160, 'moving'],
  ['07:53', [-700, -450], 180, 40, 160, 'moving'],
  ['08:00', [-700, -450], 0, 40, 160, 'formed'],
  ['08:20', [-341, 134], 10, 40, 160, 'moving'],
  ['08:42', [100, 2950], 90, 200, 20, 'formed'],
  ['08:50', [300, 2950], 90, 200, 20, 'engaged'],
  ['08:58', [100, 2900], 270, 150, 30, 'routed', null, 400],
  ['09:30', [-900, 2600], null, 120, 40, 'routed'],
  ['10:40', [-2800, 0], null, 120, 40, 'routed'],
  ['12:20', [-2600, -4500], 20, 150, 40, 'formed', 'At the baggage', 380],
  ['19:30', [-2600, -4500], 20, 150, 40, 'formed'],
  ['20:30', [-3000, -6700], 180, 40, 120, 'gone'],
]);
// The left wing (Hamilton): west of the redoubts "partly through a village and partly through a wood where the trees were mostly felled" (Nils Gyllenstierna), then on the left of the main battle.
const cavLeftMorning = (x, back, fr) => [
  ['04:12', [x, -900 - back], 0, 40, null, 'moving'],
  ['04:30', [x - 150, -200 - back], 10, 40, null, 'moving', 'Past the felled trees at the edge of the Budyshchi wood'],
  ['04:45', [-150, 450 - back], 30, fr, 20, 'engaged', 'Through the redoubts, finds the Russian horse drawn up; "after a little resistance they took to flight"'],
  ['05:15', [0, 1150 - back], 30, fr, 20, 'engaged', 'Drives Bauer\'s dragoons back'],
  ['05:40', [150, 1900 - back], 0, fr, 20, 'moving'],
];
swCav('se-ducker', 'Gyllenstierna\'s and Dücker\'s dragoons', 'Dücker', 'dragoons', 16, 1000, 'ducker', [
  ...cavLeftMorning(-1000, 250, 280),
  ['06:15', HOLLOW['se-ducker'], 90, 280, 20, 'formed'],
  ['08:00', HOLLOW['se-ducker'], 90, 280, 20, 'formed'],
  ['08:15', [-80, 2850], 90, 200, 40, 'formed', 'The left wing\'s horse stands "a good way behind the infantry" (Nils Gyllenstierna)'],
  ['08:40', [250, 2480], 120, 200, 40, 'moving', 'Gyllenkrok leads Colonel Gyllenstierna\'s dragoons at a battalion\'s rear; its volley at 60 paces sends them off'],
  ['08:47', [480, 2400], 110, 200, 40, 'engaged'],
  ['08:55', [250, 2400], 270, 160, 40, 'routed', 'Colonel Gyllenstierna taken', 800],
  ['09:30', [-600, 1700], null, 120, 40, 'routed'],
  ['10:40', [-2000, -1700], null, 120, 40, 'routed'],
  ['12:20', [-3650, -4100], 20, 150, 40, 'formed', 'At the baggage', 700],
  ['19:30', [-3650, -4100], 20, 150, 40, 'formed'],
  ['20:30', [-4300, -6650], 180, 40, 120, 'gone'],
]);
swCav('se-hamilton', 'Hamilton\'s column: Skånska ständer, Åbo and Östgöta horse', 'Hamilton', 'cavalry', 24, 1800, 'hamilton', [
  ...cavLeftMorning(-700, 0, 360),
  ['06:15', HOLLOW['se-hamilton'], 90, 360, 20, 'formed'],
  ['08:00', HOLLOW['se-hamilton'], 90, 360, 20, 'formed'],
  ['08:15', [-50, 3200], 90, 260, 40, 'formed'],
  ['08:42', [450, 3200], 90, 260, 40, 'moving'],
  ['08:50', [640, 3180], 90, 260, 40, 'engaged', 'Holds off Bauer\'s dragoons; Prince Max takes five standards'],
  ['09:08', [300, 3100], 270, 260, 40, 'engaged', null, 1200],
  ['09:15', [-60, 2800], 250, 200, 40, 'routed', 'Driven onto the edge of the Budyshchi wood; Hamilton taken'],
  ['09:45', [-1200, 2400], null, 150, 40, 'routed'],
  ['10:50', [-2600, -800], null, 150, 40, 'routed'],
  ['12:30', [-4000, -4750], 20, 180, 40, 'formed', 'At the baggage', 1000],
  ['19:30', [-4000, -4750], 20, 180, 40, 'formed'],
  ['20:30', [-4400, -6750], 180, 40, 150, 'gone'],
]);

// ---- Away from the attack (forces.md 3.5, 3.6; B24): the siege works, the Vallacks' feint, the baggage, Mazepa's Cossacks.
U('se-siege', 'se', 'Kronoberg and Södermanland battalions, with four squadrons of Life Dragoons, in the siege works', 'Siege works', 'infantry', 'battalion', 1100, 'cronman', [
  ['p20:30', [1650, -5800], 30, 200, BN_DEPTH, 'formed'],
  ['09:30', [1650, -5800], 30, 200, BN_DEPTH, 'formed'],
  ['09:45', [1650, -5800], 30, 200, BN_DEPTH, 'engaged', 'Kelin\'s sortie: half an hour\'s fight in the trenches; Colonel Weidenhaijn killed, a star redoubt by the river taken'],
  ['10:30', [1650, -5800], 30, 200, BN_DEPTH, 'engaged', null, 800],
  ['10:40', [1600, -5850], 30, 200, BN_DEPTH, 'formed'],
  ['14:00', [1600, -5850], 30, 200, BN_DEPTH, 'formed', 'Called in by Gyllenkrok\'s messenger'],
  ['14:45', [-300, -6100], 270, 40, 150, 'moving', 'Down the ravine and on toward the baggage'],
  ['16:00', [-3000, -5700], 270, 40, 150, 'moving'],
  ['16:15', [-3300, -5700], 20, 200, BN_DEPTH, 'formed', 'At the baggage', 750],
  ['19:30', [-3300, -5700], 20, 200, BN_DEPTH, 'formed'],
  ['20:30', [-3700, -6750], 180, 40, 150, 'gone'],
]);
U('se-vallacks', 'se', 'Vallack regiment', 'Vallacks', 'cavalry', 'regiment', 1000, 'koltza', [
  ['p20:30', [2650, -3400], 0, 200, 40, 'formed'],
  ['02:00', [2650, -3400], 0, 200, 40, 'formed', 'Sent along the Vorskla toward Yakovtsy to draw the Russians off'],
  ['03:00', [2450, -900], 0, 60, 200, 'moving'],
  ['03:15', add(YAKOVTSY_POST, [150, -300]), 330, 250, 40, 'engaged', 'Beaten off by the posts at Yakovtsy'],
  ['03:45', add(YAKOVTSY_POST, [150, -300]), 330, 250, 40, 'engaged'],
  ['03:55', [2500, -1300], 180, 200, 40, 'routed'],
  ['04:40', [2650, -3300], 180, 200, 40, 'formed', null, 850],
  ['05:10', [2650, -3300], 180, 200, 40, 'formed'],
  ['06:30', [-2600, -5600], 250, 40, 200, 'moving', 'Back to the baggage'],
  ['06:40', [-2700, -5650], 0, 200, 40, 'formed'],
  ['19:30', [-2700, -5650], 0, 200, 40, 'formed'],
  ['20:30', [-3200, -6800], 180, 40, 200, 'gone'],
]);
U('se-baggage', 'se', 'The baggage at Pushkarivka: 25 squadrons, 28 guns, the wagon-laager and 2,000 sick', 'Baggage', 'baggage', 'regiment', 4500, 'kruse', [
  ['p20:30', BAGGAGE, 0, 420, 300, 'formed'],
  ['13:00', BAGGAGE, 0, 420, 300, 'formed', 'The guns in battery keep the Russians off through the afternoon'],
  ['19:30', BAGGAGE, 180, 420, 300, 'formed', 'The army leaves for the south'],
  ['20:30', add(BAGGAGE, [0, -600]), 180, 120, 600, 'gone', 'The "unbearably heavy" train driven south along the Vorskla'],
]);
U('ua-cossacks', 'se', 'Mazepa\'s Cossacks and the Zaporozhians', 'Mazepa', 'cavalry', 'regiment', 4000, 'mazepa', [
  ['p20:30', [-2400, -5300], 30, 450, 60, 'formed'],
  ['19:30', [-2400, -5300], 30, 450, 60, 'formed', 'Mazepa\'s men did not fight; they go south with the king'],
  ['20:30', [-2600, -6750], 180, 80, 300, 'gone'],
]);

// ======================= Russians =======================
// ---- The redoubt garrisons (forces.md 4.2, 7.5): 4,730 men of six regiments under Brigadier Aigustov.
const redoubtPts = (at, side, events) => [['p20:30', at, 180, side, side, 'formed'], ...events.map(([t, s, note, strength]) => [t, at, 180, side, side, s, note, strength])];
const TNAMES = ['westernmost, by the Budyshchi wood', 'second from the west', 'third from the west', 'fourth from the west', 'fifth from the west', 'easternmost'];
T.forEach((at, i) => U(`ru-t${i + 1}`, 'ru', `Garrison of transverse redoubt ${i + 1} (${TNAMES[i]})`, `Redoubt ${i + 1}`, 'infantry', 'battalion', 470, 'aigustov', redoubtPts(at, 50, [
  ['04:28', 'engaged', 'Fires into the Swedes passing between the redoubts'],
  ['05:20', 'formed'],
  ...(i < 2 ? [['07:25', 'engaged', 'Fires on Västmanland and Hielm\'s dragoons going back for Roos'], ['08:25', 'formed']] : []),
  ['08:55', 'engaged', 'Fires on the Swedes as they fall back past the redoubts'],
  ['11:00', 'formed'],
])));
U('ru-l4', 'ru', 'Garrison of the southernmost forward redoubt (unfinished)', 'Forward 4', 'infantry', 'company', 250, 'aigustov', [['p22:00', L[4], 180, 40, 40, 'formed', 'Digging through the night'], ['03:30', L[4], 180, 40, 40, 'formed'], ['04:00', L[4], 180, 40, 40, 'engaged', 'Stormed by Västerbotten and Dalarna'], ['04:15', L[4], 180, 40, 40, 'destroyed', 'Its men "partly cut down and partly driven off" (Roos)', 0]]);
U('ru-l3', 'ru', 'Garrison of the second forward redoubt (unfinished)', 'Forward 3', 'infantry', 'company', 250, 'aigustov', [['p22:00', L[3], 180, 40, 40, 'formed', 'Digging through the night'], ['04:15', L[3], 180, 40, 40, 'engaged'], ['04:30', L[3], 180, 40, 40, 'destroyed', 'Taken by the Dalarna regiment', 0]]);
U('ru-l2', 'ru', 'Garrison of the third forward redoubt, the "great redoubt"', 'Great redoubt', 'infantry', 'battalion', 600, 'aigustov', [['p22:00', L[2], 180, 55, 55, 'formed'], ['04:25', L[2], 180, 55, 55, 'engaged', 'A colonel of Rentzel\'s division holds it against three assaults (Roos)'], ['05:50', L[2], 180, 55, 55, 'formed', null, 450], ['08:55', L[2], 180, 55, 55, 'engaged'], ['11:00', L[2], 180, 55, 55, 'formed']]);
U('ru-l1', 'ru', 'Garrison of the fourth forward redoubt', 'Forward 1', 'infantry', 'company', 450, 'aigustov', [['p22:00', L[1], 180, 55, 55, 'formed'], ['04:35', L[1], 180, 55, 55, 'engaged'], ['05:20', L[1], 180, 55, 55, 'formed']]);
U('ru-yakovtsy', 'ru', 'Post at Yakovtsy: two battalions and the Rostov and Ustyuzhsk dragoons', 'Yakovtsy post', 'infantry', 'regiment', 1700, null, [
  ['p20:30', YAKOVTSY_POST, 200, 200, 60, 'formed'], ['03:15', YAKOVTSY_POST, 200, 200, 60, 'engaged', 'Beats off the Vallacks'], ['03:45', YAKOVTSY_POST, 200, 200, 60, 'formed']]);

// ---- The infantry in the camp (forces.md 4.5): each unit's place inside the rampart until it marches out.
const SLOT = (k) => [1650 + (k % 4) * 170, 1500 - Math.floor(k / 4) * 200];
// The first line once out, north (right) to south (left), facing west; about 15 m between battalions (forces.md 5.3).
const R_LINE = [['ru-guards-1', 290], ['ru-golitsyn-1', 230], ['ru-repnin-1a', 230], ['ru-repnin-1b', 290], ['ru-novgorod-1', 75], ['ru-hallart-1a', 230], ['ru-hallart-1b', 230], ['ru-hallart-1c', 150]];
const RL = {}; { let y = 2950; for (const [id, w] of R_LINE) { RL[id] = { y: y - w / 2, w }; y -= w + 15; } }
const R2 = { 'ru-golitsyn-2': [2700, 390], 'ru-repnin-2': [2150, 380], 'ru-novgorod-2': [RL['ru-novgorod-1'].y, 75], 'ru-hallart-2': [1450, 560] };
const rl = (id, x) => [x, RL[id] ? RL[id].y : R2[id][0]];
const rw = (id) => (RL[id] ? RL[id].w : R2[id][1]);
/** The out-and-back of a line unit: in the camp (slot k), out on a flank of the camp (north or south), then into the line at x. */
const FLANK = { 0: [1650, 2690], 1: [1650, 2490], 2: [1650, 2290], 3: [1650, 2090], 8: [1850, 2500], 9: [1850, 2250], 4: [1650, 430], 5: [1850, 430], 6: [2050, 430], 7: [2250, 470] };
const ruLine = (id, k, flank, x, pts, home = true) => {
  const w = rw(id), y = rl(id, 0)[1], flankAt = FLANK[k] || SLOT(k);
  return [
    ['p20:30', SLOT(k), 270, Math.min(w, 140), 40, 'formed'],
    [flank === 'n' ? '05:45' : '06:05', SLOT(k), 270, Math.min(w, 140), 40, 'formed'],
    [flank === 'n' ? '06:10' : '06:30', flankAt, 270, Math.min(w, 180), FLANK[k] ? 16 : 40, 'formed', FLANK[k] ? 'Led out of the camp onto its flank' : null],
    ['07:15', flankAt, 270, Math.min(w, 180), FLANK[k] ? 16 : 40, 'formed'],
    ['07:55', [x + 80, y], 270, w, BN_DEPTH, 'formed', 'In order of battle, two lines, guns in the gaps'],
    ...pts,
    ...(home ? [['12:00', null], ['12:50', [x + 400, y], 90, w, BN_DEPTH, 'formed', 'Peter recalls the infantry to the camp'], ['13:20', SLOT(k), 270, Math.min(w, 140), 40, 'formed']] : []),
  ];
};
/** Fill a ['12:00', null] point with the place of the point before it. */
const fillHold = (pts) => pts.map((p, i) => (p[1] === null ? [p[0], pts[i - 1][1], pts[i - 1][2], pts[i - 1][3], pts[i - 1][4], 'formed'] : p));
const ruInf = (id, name, short, men, cmd, pts) => U(id, 'ru', name, short, 'infantry', 'regiment', men, cmd, fillHold(pts));
const XR0 = XR;   // the first line's place after coming forward
const fwd = (id, t, x, state = 'formed', note, strength) => [t, rl(id, x), 270, rw(id), BN_DEPTH, state, note, strength];

ruInf('ru-guards-1', 'Preobrazhensky and Semyonovsky Guards, first line', 'Guards', 2000, 'golitsyn', ruLine('ru-guards-1', 0, 'n', XR0, [
  fwd('ru-guards-1', '08:15', XR0),
  fwd('ru-guards-1', '08:35', XR0),
  ['08:50', [700, 2600], 200, 290, BN_DEPTH, 'engaged', 'Wheels in on the Swedish left'],
  ['09:05', [500, 2450], 250, 290, BN_DEPTH, 'engaged'],
  ['09:35', [180, 2450], 270, 290, BN_DEPTH, 'formed', 'Halts at the edge of the wood where the Swedes had formed'],
]).concat([['19:30', SLOT(0), 270, 140, 40, 'formed', 'Golitsyn with the Guards sent after the Swedes'], ['20:30', [-200, -1400], 220, 40, 300, 'moving']]));
ruInf('ru-golitsyn-1', 'Ingermanland and Astrakhan regiments, first line', 'Ingermanland', 1400, 'golitsyn', ruLine('ru-golitsyn-1', 1, 'n', XR0, [
  fwd('ru-golitsyn-1', '08:15', XR0),
  fwd('ru-golitsyn-1', '08:30', XR0 - 120, 'engaged', 'Pushes back the Swedish left'),
  ['08:45', [760, 2420], 240, 230, BN_DEPTH, 'engaged'],
  ['09:35', [180, 2150], 270, 230, BN_DEPTH, 'formed'],
]));
ruInf('ru-repnin-1a', 'Repnin\'s grenadiers and the Kiev regiment, first line', 'Kiev', 1300, 'repnin', ruLine('ru-repnin-1a', 2, 'n', XR0, [
  fwd('ru-repnin-1a', '08:15', XR0),
  fwd('ru-repnin-1a', '08:21', XR0, 'engaged'),
  fwd('ru-repnin-1a', '08:27', XR0, 'engaged', 'Takes more Swedish colours than any other regiment: Uppland\'s, Östergötland\'s, the Guard\'s'),
  fwd('ru-repnin-1a', '08:50', XR0 - 80, 'engaged'),
  ['09:35', [180, 1850], 270, 230, BN_DEPTH, 'formed'],
]));
ruInf('ru-repnin-1b', 'Narva, Schlüsselburg and Butyrsky regiments, first line', 'Narva', 1750, 'repnin', ruLine('ru-repnin-1b', 3, 'n', XR0, [
  fwd('ru-repnin-1b', '08:15', XR0),
  fwd('ru-repnin-1b', '08:21', XR0, 'engaged'),
  fwd('ru-repnin-1b', '08:25', XR0, 'engaged'),
  fwd('ru-repnin-1b', '08:32', XR0 + 50, 'engaged', 'The Butyrsky battalion gives way'),
  fwd('ru-repnin-1b', '08:50', XR0 - 20, 'engaged', 'The Narva regiment takes five Guard colours'),
  ['09:35', [180, 1550], 270, 290, BN_DEPTH, 'formed'],
]));
ruInf('ru-novgorod-1', 'Novgorod regiment, 1st battalion', 'Novgorod I', 550, 'repnin', ruLine('ru-novgorod-1', 4, 's', XR0, [
  fwd('ru-novgorod-1', '08:15', XR0),
  fwd('ru-novgorod-1', '08:21', XR0, 'engaged'),
  fwd('ru-novgorod-1', '08:25', XR0, 'engaged'),
  ['08:31', rl('ru-novgorod-1', XR0 + 150), 90, 75, 20, 'routed', 'Overrun by the Guard; two guns lost', 300],
  ['08:42', rl('ru-novgorod-1', XR0 + 200), 270, 75, BN_DEPTH, 'formed', 'Rallies behind the second line'],
  ['09:35', rl('ru-novgorod-1', XR0 + 200), 270, 75, BN_DEPTH, 'formed'],
]));
ruInf('ru-hallart-1a', 'Moscow and Sibir regiments, first line', 'Moscow', 1300, 'hallart', ruLine('ru-hallart-1a', 5, 's', XR0, [
  fwd('ru-hallart-1a', '08:15', XR0),
  fwd('ru-hallart-1a', '08:21', XR0, 'engaged'),
  fwd('ru-hallart-1a', '08:25', XR0, 'engaged'),
  fwd('ru-hallart-1a', '08:32', XR0 + 60, 'engaged', 'Gives way before the Swedish right, then closes in'),
  fwd('ru-hallart-1a', '08:50', XR0 + 30, 'engaged'),
  ['09:35', [250, 1250], 270, 230, BN_DEPTH, 'formed'],
]));
ruInf('ru-hallart-1b', 'Pskov, Kazan and Vologda regiments, first line', 'Pskov', 1250, 'hallart', ruLine('ru-hallart-1b', 6, 's', XR0, [
  fwd('ru-hallart-1b', '08:15', XR0),
  fwd('ru-hallart-1b', '08:21', XR0, 'engaged'),
  fwd('ru-hallart-1b', '08:25', XR0, 'engaged'),
  fwd('ru-hallart-1b', '08:32', XR0 + 60, 'engaged', 'Gives way, then closes in; the Pskov regiment takes five Skaraborg colours'),
  fwd('ru-hallart-1b', '08:50', XR0 + 30, 'engaged'),
  ['09:35', [250, 1000], 270, 230, BN_DEPTH, 'formed'],
]));
ruInf('ru-hallart-1c', 'Nizhny Novgorod regiment and Busch\'s grenadiers, first line', 'Nizhny Novgorod', 900, 'hallart', ruLine('ru-hallart-1c', 7, 's', XR0, [
  fwd('ru-hallart-1c', '08:15', XR0),
  fwd('ru-hallart-1c', '08:21', XR0, 'engaged'),
  ['08:40', add(rl('ru-hallart-1c', XR0 + 20), [0, -40]), 240, 60, 60, 'engaged', 'Forms square against the Swedish horse'],
  ['09:00', add(rl('ru-hallart-1c', XR0 + 20), [0, -40]), 240, 60, 60, 'engaged'],
  ['09:35', [300, 800], 270, 150, BN_DEPTH, 'formed'],
]));
// The second line, 200-300 paces behind (Artamonov p. 404).
const X2 = XR0 + 180;
ruInf('ru-golitsyn-2', 'Guards, Ingermanland and Astrakhan, second line', 'Golitsyn 2nd', 2300, 'golitsyn', ruLine('ru-golitsyn-2', 8, 'n', X2, [
  fwd('ru-golitsyn-2', '08:15', X2),
  ['08:55', [850, 2750], 240, 390, BN_DEPTH, 'formed'],
  ['09:35', [500, 2800], 270, 390, BN_DEPTH, 'formed'],
]));
ruInf('ru-repnin-2', 'Repnin\'s division, second line', 'Repnin 2nd', 2000, 'repnin', ruLine('ru-repnin-2', 9, 'n', X2, [
  fwd('ru-repnin-2', '08:15', X2),
  fwd('ru-repnin-2', '08:45', X2 - 120),
  ['09:35', [500, 2150], 270, 380, BN_DEPTH, 'formed'],
]));
ruInf('ru-novgorod-2', 'Novgorod regiment, 2nd battalion', 'Novgorod II', 550, 'repnin', ruLine('ru-novgorod-2', 10, 's', X2, [
  fwd('ru-novgorod-2', '08:15', X2),
  fwd('ru-novgorod-2', '08:33', X2),
  fwd('ru-novgorod-2', '08:38', XR0 + 100, 'engaged', 'Led into the gap by Peter in person'),
  fwd('ru-novgorod-2', '08:58', XR0 + 40, 'engaged'),
  ['09:35', [500, 1850], 270, 75, BN_DEPTH, 'formed'],
]));
ruInf('ru-hallart-2', 'Hallart\'s division, second line', 'Hallart 2nd', 3000, 'hallart', ruLine('ru-hallart-2', 11, 's', X2, [
  fwd('ru-hallart-2', '08:15', X2),
  fwd('ru-hallart-2', '08:34', X2),
  fwd('ru-hallart-2', '08:40', XR0 + 120, 'engaged', 'Closes on the Swedish right'),
  fwd('ru-hallart-2', '08:58', XR0 + 60, 'engaged'),
  ['09:35', [550, 1350], 270, 560, BN_DEPTH, 'formed'],
]));
U('ru-guns-n', 'ru', 'Regimental guns of Golitsyn\'s and Repnin\'s divisions', 'Guns', 'artillery', 'regiment', 400, 'bruce', [
  ['07:40', [1450, 2000], 270, 60, 20, 'moving'],
  ['08:05', [XR0 - 25, 2400], 270, 140, 12, 'formed'],
  ['08:12', [XR0 - 25, 2400], 270, 140, 12, 'engaged', 'Round shot, then canister (the day-book: "at the start of the ninth hour")'],
  ['08:45', [XR0 - 25, 2400], 270, 140, 12, 'engaged'],
  ['09:00', [XR0 - 25, 2400], 270, 140, 12, 'formed'],
  ['12:00', [XR0 - 25, 2400], 270, 140, 12, 'formed'],
  ['12:50', [1700, 1900], 90, 60, 20, 'formed'],
]);
U('ru-guns-s', 'ru', 'Regimental guns of Hallart\'s division', 'Guns', 'artillery', 'regiment', 300, 'bruce', [
  ['07:40', [1450, 900], 270, 60, 20, 'moving'],
  ['08:05', [XR0 - 25, 1500], 270, 140, 12, 'formed'],
  ['08:12', [XR0 - 25, 1500], 270, 140, 12, 'engaged'],
  ['08:28', [XR0 - 25, 1500], 270, 140, 12, 'engaged'],
  ['08:32', [XR0 + 40, 1500], 270, 140, 12, 'routed', 'More than ten guns taken by the Swedish right'],
  ['08:58', [XR0 + 40, 1500], 270, 140, 12, 'formed', 'Retaken'],
  ['12:00', [XR0 + 40, 1500], 270, 140, 12, 'formed'],
  ['12:50', [1700, 1000], 90, 60, 20, 'formed'],
]);
U('ru-camp-reserve', 'ru', 'Reserve in the camp: nine battalions and the heavy guns under Günther', 'Camp reserve', 'infantry', 'regiment', 4000, 'gunther', [
  ['p20:30', [2290, 1300], 270, 400, 30, 'formed'], ['05:15', [2290, 1300], 270, 400, 30, 'formed'],
  ['05:25', [1900, 720], 210, 250, 30, 'engaged', 'The camp\'s guns beat off Lewenhaupt at its south corner'],
  ['05:55', [1900, 720], 210, 250, 30, 'formed'], ['06:25', [2290, 1300], 270, 400, 30, 'formed']]);
ruInf('ru-rentzel', 'Rentzel\'s detachment: Tobolsk, Koporye and three more battalions', 'Rentzel', 2490, 'rentzel', [
  ['p20:30', SLOT(12), 270, 140, 40, 'formed'],
  ['06:00', SLOT(12), 270, 140, 40, 'formed', 'Sent with Heinske\'s dragoons against the battalions in the wood'],
  ['06:20', [1900, 450], 200, 40, 200, 'moving'],
  ['06:45', [1150, -250], 235, 40, 200, 'moving'],
  ['06:55', [750, -450], 250, 360, BN_DEPTH, 'formed'],
  ['07:02', add(roosAt(40), [80, 30]), 260, 360, BN_DEPTH, 'engaged', 'Salvoes, then the charge with swords and bayonets: about 400 Swedes fall on the spot (Roos)'],
  ['07:15', add(roosAt(0), [30, 0]), 230, 360, BN_DEPTH, 'engaged'],
  ['07:45', [550, -1650], 200, 40, 200, 'moving'],
  ['08:30', [1650, -3000], 150, 40, 200, 'moving'],
  ['09:05', [2380, -4380], 170, 300, BN_DEPTH, 'engaged', 'Rings the Guards\' redoubt; guns brought down from the town'],
  ['09:12', [2380, -4380], 170, 300, BN_DEPTH, 'formed', 'Grants Roos two hours'],
  ['11:05', [2380, -4380], 170, 300, BN_DEPTH, 'formed'],
  ['11:20', [2440, -4440], 170, 300, BN_DEPTH, 'formed', 'Takes the surrender', 2300],
]);
ruInf('ru-golovin', 'Golovin\'s three battalions', 'Golovin', 1300, 'golovin', [
  ['p20:30', SLOT(13), 270, 140, 40, 'formed'],
  ['07:00', SLOT(13), 270, 140, 40, 'formed', 'Sent to the monastery to open the way to Poltava'],
  ['07:20', [2200, 300], 180, 40, 150, 'moving'],
  ['07:45', [2250, -1600], 185, 40, 150, 'moving'],
  ['08:20', [2650, -3500], 165, 40, 150, 'moving'],
  ['08:30', [2700, -3600], 270, 230, BN_DEPTH, 'formed', 'At the monastery; in touch with the town'],
  ['08:50', [2700, -3600], 270, 230, BN_DEPTH, 'formed'],
  ['09:15', [2680, -4430], 240, 230, BN_DEPTH, 'engaged', 'To the Guards\' redoubt with Rentzel'],
  ['09:25', [2680, -4430], 240, 230, BN_DEPTH, 'formed'],
]);
ruInf('ru-kelin', 'Poltava garrison', 'Garrison', 4000, 'kelin', [
  ['p20:30', FORTRESS, 0, 260, 60, 'formed'],
  ['08:30', FORTRESS, 0, 260, 60, 'formed'],
  ['08:50', [2150, -4800], 330, 300, BN_DEPTH, 'formed', 'A line from the town gate down to the alder marsh cuts Roos off from the siege works (Roos)', 1500],
  ['09:20', [2150, -4800], 330, 300, BN_DEPTH, 'formed'],
  ['09:40', [1700, -5700], 210, 300, BN_DEPTH, 'engaged', 'The sortie against the siege works'],
  ['10:30', [1700, -5700], 210, 300, BN_DEPTH, 'engaged'],
  ['11:00', [1700, -5650], 210, 300, BN_DEPTH, 'formed'],
  ['12:00', FORTRESS, 0, 260, 60, 'formed', 'Back in the town'],
]);

// ---- The cavalry (forces.md 4.3, 4.6): three lines behind the transverse redoubts; forward into the gaps at the alarm; the fight; Bauer to the camp's right, Menshikov and Heinske against Roos; then the wings of the main battle.
const ruCav = (id, name, short, sq, men, cmd, pts) => U(id, 'ru', name, short, 'dragoons', 'regiment', men, cmd, fillHold(pts));
ruCav('ru-menshikov-1', 'Menshikov\'s Life Regiment and life squadron, Yaroslavl and Kiev dragoons', 'Menshikov', 15, 2200, 'menshikov', [
  ['p20:30', [0, 450], 180, 450, 20, 'formed'],
  ['03:30', [0, 450], 180, 450, 20, 'formed', 'The alarm: the horse goes forward into the gaps'],
  ['03:50', [-500, -250], 180, 380, 20, 'formed'],
  ['04:28', [-500, -230], 180, 380, 20, 'engaged', 'Into the Swedish columns at the edge of the Budyshchi wood'],
  ['04:45', [-120, 560], 210, 380, 20, 'engaged'],
  ['05:15', [80, 1270], 210, 380, 20, 'engaged'],
  ['05:45', [1500, 2300], 60, 60, 300, 'moving', 'Drawn back to the camp'],
  ['06:00', [2050, 2300], 270, 380, 20, 'formed'],
  ['07:20', [2050, 2300], 270, 380, 20, 'formed', 'Led round behind the infantry to the left wing'],
  ['08:00', [1150, 900], 270, 380, 20, 'formed'],
  ['08:40', [1150, 900], 270, 380, 20, 'formed'],
  ['08:47', [960, 880], 290, 380, 20, 'engaged', 'Against Creutz\'s horse'],
  ['09:08', [650, 900], 270, 380, 20, 'engaged'],
  ['09:22', [-380, 250], 230, 300, 30, 'engaged', 'The pursuit past the redoubts by the wood'],
  ['10:30', [-1800, -800], 230, 300, 30, 'moving'],
  ['12:00', [-1800, -800], 50, 300, 30, 'formed', 'Called back to the camp'],
  ['13:30', [1200, 700], 270, 380, 20, 'formed'],
]);
ruCav('ru-menshikov-2', 'Ingermanland, Vyatka and Novgorod dragoons', 'Vyatka', 15, 2250, 'menshikov', [
  ['p20:30', [520, 450], 180, 450, 20, 'formed'],
  ['03:30', [520, 450], 180, 450, 20, 'formed'],
  ['03:50', [500, -450], 180, 380, 20, 'formed'],
  ['04:16', [480, -400], 200, 380, 20, 'engaged', 'Sabres against the Swedish right in the passage between the redoubts; the Vyatka men take Hälsinge colours'],
  ['04:55', [500, 380], 200, 380, 20, 'engaged'],
  ['05:15', [650, 800], 200, 380, 20, 'engaged'],
  ['05:45', [1800, 2500], 60, 60, 300, 'moving'],
  ['06:00', [2300, 2300], 270, 380, 20, 'formed'],
  ['07:20', [2300, 2300], 270, 380, 20, 'formed'],
  ['08:00', [1200, 600], 270, 380, 20, 'formed'],
  ['08:42', [1200, 600], 270, 380, 20, 'formed'],
  ['08:50', [980, 650], 290, 380, 20, 'engaged'],
  ['09:10', [700, 700], 270, 380, 20, 'engaged'],
  ['09:25', [-200, 0], 230, 300, 30, 'moving'],
  ['10:30', [-1500, -1500], 230, 300, 30, 'moving'],
  ['12:00', [-1500, -1500], 50, 300, 30, 'formed'],
  ['13:30', [1250, 250], 270, 380, 20, 'formed'],
]);
ruCav('ru-bauer-1', 'Bauer\'s first line: the General Squadron, Moscow, Novotroitsk and Arkhangelgorod dragoons', 'Bauer', 23, 4100, 'bauer', [
  ['p20:30', [100, 750], 180, 650, 20, 'formed'],
  ['03:30', [100, 750], 180, 650, 20, 'formed'],
  ['03:55', [-100, 300], 180, 600, 20, 'formed'],
  ['04:35', [100, 450], 200, 600, 20, 'engaged'],
  ['04:45', [350, 700], 200, 600, 20, 'engaged'],
  ['05:15', [600, 1250], 200, 600, 20, 'engaged', 'Ordered to give ground to the right of the camp, the high ground on its flank'],
  ['05:50', [1500, 3100], 30, 60, 400, 'moving'],
  ['06:05', [1700, 3150], 270, 450, 30, 'formed'],
  ['07:30', [1700, 3150], 270, 450, 30, 'formed'],
  ['08:00', [1050, 3200], 270, 450, 30, 'formed', 'The right wing, south of the Pobyvanka'],
  ['08:48', [1050, 3200], 270, 450, 30, 'formed'],
  ['08:55', [700, 3180], 270, 450, 30, 'engaged', 'Against Hamilton\'s horse'],
  ['09:12', [380, 3120], 260, 450, 30, 'engaged'],
  ['09:30', [-150, 3000], 250, 300, 40, 'engaged', 'Drives them onto the Budyshchi wood; the Arkhangelgorod dragoons take Rehnskiöld'],
  ['10:30', [-2300, 1600], 230, 300, 40, 'moving', 'The pursuit, "as long as the horses could go"'],
  ['11:30', [-2700, -900], 200, 300, 40, 'moving'],
  ['12:00', [-2700, -900], 50, 300, 40, 'formed', 'Called back to the camp'],
  ['13:45', [1700, 2400], 270, 450, 30, 'formed'],
  ['19:30', [1700, 2400], 270, 450, 30, 'formed', 'Sent after the Swedes with Golitsyn'],
  ['20:30', [-500, -900], 225, 60, 400, 'moving'],
]);
ruCav('ru-bauer-2', 'Bauer\'s second line: Vladimir, Vologda, Nevsky and Nizhny Novgorod dragoons', 'Bauer 2nd', 20, 3600, 'bauer', [
  ['p20:30', [150, 1050], 180, 650, 20, 'formed'],
  ['03:30', [150, 1050], 180, 650, 20, 'formed'],
  ['03:55', [150, 900], 180, 600, 20, 'formed'],
  ['04:50', [250, 1000], 200, 600, 20, 'engaged'],
  ['05:15', [500, 1550], 200, 600, 20, 'engaged'],
  ['05:50', [1800, 3150], 30, 60, 400, 'moving'],
  ['06:05', [2000, 3200], 270, 450, 30, 'formed'],
  ['07:30', [2000, 3200], 270, 450, 30, 'formed'],
  ['08:00', [1250, 3250], 270, 450, 30, 'formed'],
  ['09:00', [1250, 3250], 270, 450, 30, 'formed'],
  ['09:35', [200, 3250], 260, 300, 40, 'moving'],
  ['10:30', [-1500, 2000], 230, 300, 40, 'moving'],
  ['12:00', [-1500, 2000], 50, 300, 40, 'formed'],
  ['13:30', [1900, 2700], 270, 450, 30, 'formed'],
]);
ruCav('ru-heinske', 'Heinske\'s five dragoon regiments: Troitsk, Smolensk, Yamburg, St Petersburg, Kargopol', 'Heinske', 25, 3000, 'heinske', [
  ['p20:30', [700, 750], 180, 500, 20, 'formed'],
  ['03:30', [700, 750], 180, 500, 20, 'formed'],
  ['03:55', [800, 300], 180, 500, 20, 'formed'],
  ['04:30', [800, 300], 200, 500, 20, 'engaged'],
  ['05:15', [900, 900], 200, 500, 20, 'engaged'],
  ['05:45', [1650, 350], 160, 60, 400, 'moving', 'Drawn back under the camp\'s guns'],
  ['06:00', [1650, 350], 210, 400, 20, 'formed', 'Sent with Rentzel and Menshikov against the battalions in the wood'],
  ['06:30', [800, 250], 250, 60, 300, 'moving'],
  ['06:58', [250, -420], 150, 400, 20, 'formed'],
  ['07:08', [230, -560], 150, 400, 20, 'engaged', 'Against Roos\'s flank; Schlippenbach taken'],
  ['07:20', [300, -700], 160, 400, 20, 'engaged'],
  ['07:50', [150, -1800], 180, 60, 300, 'moving'],
  ['08:40', [1300, -3700], 150, 60, 300, 'moving', 'Clears the ground round Poltava'],
  ['09:00', [1950, -3950], 200, 400, 20, 'formed'],
  ['12:00', [1950, -3950], 200, 400, 20, 'formed'],
  ['13:00', [1600, -1500], 0, 60, 300, 'moving'],
  ['14:00', [1500, 300], 270, 400, 20, 'formed'],
]);
ruCav('ru-volkonsky', 'Volkonsky\'s six dragoon regiments', 'Volkonsky', 25, 4000, 'volkonsky', [
  ['p20:30', [800, 1050], 180, 500, 20, 'formed'],
  ['03:30', [800, 1050], 180, 500, 20, 'formed'],
  ['05:00', [1000, 950], 180, 500, 20, 'engaged'],
  ['05:25', [1100, 1250], 200, 500, 20, 'engaged'],
  ['05:55', [1150, 3500], 20, 60, 400, 'moving'],
  ['06:05', [1300, 3650], 270, 450, 30, 'formed'],
  ['06:45', [1300, 3650], 270, 450, 30, 'formed', 'Sent off toward Skoropadsky\'s Cossacks'],
  ['07:20', [700, 4500], 290, 60, 400, 'moving'],
  ['07:50', [-600, 4700], 270, 60, 400, 'moving'],
  ['08:00', [-700, 4700], 200, 450, 30, 'formed', 'Beyond Tachtaulovo: "none of them at the general battle" (Peter\'s Journal)'],
  ['09:30', [-700, 4700], 200, 450, 30, 'formed'],
  ['10:30', [-2200, 2000], 210, 60, 400, 'moving', 'In the pursuit'],
  ['11:40', [-3200, -600], 200, 60, 400, 'moving'],
  ['12:00', [-3200, -600], 30, 450, 30, 'formed'],
]);
U('ua-skoropadsky', 'ru', 'Hetman Skoropadsky\'s Cossacks', 'Skoropadsky', 'cavalry', 'regiment', 6000, 'skoropadsky', [
  ['p20:30', add(TACHTAULOVO, [-900, 1000]), 180, 700, 60, 'formed'],
  ['09:30', add(TACHTAULOVO, [-900, 1000]), 180, 700, 60, 'formed'],
  ['10:40', [-3000, 1500], 200, 100, 500, 'moving', 'In the pursuit'],
  ['12:00', [-3800, -800], 200, 100, 500, 'moving'],
  ['12:20', [-3800, -800], 30, 700, 60, 'formed'],
]);

// ======================= People =======================
// [id, name, role, side, track [[time, unit] | [time, [x, y]]], events [[time, kind, text, at?]]]
const people = [];
const P = (id, name, role, side, track, events = []) => people.push({ id, name, role, side, track, events });
/** Where unit `id` is at time t (straight between its points), in metres. */
function where(id, t) {
  const u = unit(id), m = minutes(t), pts = u.pts.map((p) => [minutes(p[0]), p[1]]).sort((a, b) => a[0] - b[0]);
  let i = 0; while (i < pts.length - 1 && pts[i + 1][0] <= m) i++;
  const [a, b] = [pts[i], pts[i + 1]]; if (!b) return a[1];
  const k = Math.max(0, Math.min(1, (m - a[0]) / (b[0] - a[0]))); return [a[1][0] + (b[1][0] - a[1][0]) * k, a[1][1] + (b[1][1] - a[1][1]) * k];
}
const ev = (t, kind, text, at) => [t, kind, text, typeof at === 'string' ? where(at, t) : at];

// The king's litter: with the Guard, past the redoubts in the horse's track, then with Östergötland; set down by the little marsh in the hollow; on a hillock behind the right wing; smashed at a marsh in the wood as the army broke; on horseback to the baggage.
const KING_HILL = [-150, 1300];
const LITTER_SMASHED = [-765, 2120];   // "at a marsh in the wood about 800 m northeast of the Maly Budyshchi church" (sv Wikipedia, B20)
P('charles', 'Charles XII, king of Sweden', 'King; shot in the foot on 27 June, carried in a litter, he left the command on the field to Rehnskiöld', 'se', [
  ['p20:30', 'se-lg-1'], ['04:50', 'se-lg-1'], ['05:00', [280, -60]], ['05:10', 'se-ostergotland'], ['06:30', 'se-ostergotland'], ['06:40', [300, 3050]], ['08:05', [300, 3050]],
  ['08:20', KING_HILL], ['08:50', KING_HILL], ['08:58', LITTER_SMASHED], ['09:05', LITTER_SMASHED], ['09:30', [-480, 250]], ['10:30', [-1900, -2000]], ['12:00', [-2900, -4300]], ['13:00', [-3700, -5650]],
  ['19:30', [-3700, -5650]], ['20:30', [-3900, -6700]],
], [
  ev('04:00', 'action', 'At a council with Rehnskiöld, Piper and Lewenhaupt, decides to go on with the attack though surprise is lost (sv Wikipedia).', null),
  ev('05:00', 'action', 'Passing the redoubts, the litter\'s right pole is shot away and mended under fire; drabants and guardsmen of its guard fall (B10).', [280, -60]),
  ev('06:45', 'action', 'The litter is set down by a little marsh; Piper sits on a drum beside it and the officers come to congratulate the king (Gyllenkrok; B11).', [300, 3050]),
  ev('08:20', 'action', 'On a little hill behind the right wing, with 14 guardsmen and 4 drabants left of his guard (sv Wikipedia).', KING_HILL),
  ev('09:00', 'action', 'A cannon shot smashes the litter at a marsh as the army breaks. He is put on the trooper Bass\'s horse; when that is shot, the wounded Giertta gives him his; about twenty of his guard fall here (Adlerfelt\'s Relation; sv Wikipedia; B20).', LITTER_SMASHED),
  ev('13:00', 'arrives', 'At the baggage at Pushkarivka, where his foot is dressed and he learns that Piper and Rehnskiöld are gone (B23).', [-3700, -5650]),
  ev('20:30', 'leaves', 'South along the Vorskla with what is left of the army. He crossed the Dnieper at Perevolochna on the night of 10-11 July with about 1,500 Swedes and as many Cossacks; the army left behind surrendered there on 11 July (B26).', [-3900, -6700]),
]);
P('rehnskiold', 'Carl Gustaf Rehnskiöld', 'Field marshal, in command on the field', 'se', [
  ['p20:30', 'se-livreg'], ['06:10', 'se-livreg'], ['06:40', [450, 2600]], ['08:00', [450, 2600]], ['08:10', 'se-lg-1'], ['08:45', 'se-lg-1'], ['08:55', 'se-taube'], ['09:08', 'se-taube'], ['09:20', [-430, 230]],
], [
  ev('08:00', 'action', 'Tells the king the Russians are coming out of their lines with the infantry: "We must go against them" (Gyllenkrok; B14).', [450, 2600]),
  ev('09:05', 'action', 'To Piper\'s call to rally the fugitives: "Alles ist verloren" (sv Wikipedia; B21).', 'se-taube'),
  ev('09:20', 'captured', 'Taken by dragoons of the Arkhangelgorod regiment near the redoubt by the Budyshchi wood; he hands his sword to Sheremetev. Peter gave it back at his feast that afternoon (sv, ru Wikipedia; B21).', [-430, 230]),
]);
P('lewenhaupt', 'Adam Ludwig Lewenhaupt', 'General of infantry', 'se', [['p20:30', 'se-lg-1'], ['08:55', 'se-lg-1'], ['09:05', LITTER_SMASHED], ['09:30', [-480, 250]], ['10:30', [-1900, -2000]], ['12:00', [-2900, -4300]], ['13:00', [-3650, -5600]]], [
  ev('05:30', 'action', 'Comes within 30 sazhens of the camp\'s south corner and is beaten off by its guns (Peter\'s Journal; B9).', 'se-lg-1'),
  ev('08:35', 'action', 'Rides across to Sparre and the wounded Appelgren to rally the left (sv Wikipedia).', 'se-lg-1'),
  ev('09:05', 'action', 'Gathers men round the king at the marsh: "Do not forsake your king" (sv Wikipedia; B20).', LITTER_SMASHED),
]);
P('piper', 'Count Carl Piper', 'The king\'s chief minister, with the field chancery', 'se', [['p20:30', 'se-lg-1'], ['05:10', 'se-ostergotland'], ['06:30', 'se-ostergotland'], ['06:40', [300, 3050]], ['08:05', [300, 3050]], ['08:20', KING_HILL], ['09:00', KING_HILL], ['09:05', [-150, 1200]], ['09:20', [700, -1600]], ['09:40', [1760, -4850]]], [
  ev('09:05', 'action', 'Fearing the Cossacks, turns away with 93 men and the secretaries Hermelin and Cederhielm toward Poltava (Artamonov, quoting Piper; B21).', [-150, 1200]),
  ev('09:40', 'captured', 'Gives himself up to the commandant, Kelin, at the town (sv Wikipedia; the ru Wikipedia has him taken in the garrison\'s sortie).', [1760, -4850]),
]);
P('roos', 'Carl Gustaf Roos', 'Major general, leading the 3rd infantry column', 'se', [['p20:30', 'se-dalarna']], [
  ev('05:45', 'action', 'After three failed assaults on the great redoubt draws his battalions aside to the nearest point of the wood (Roos; B7).', 'se-dalarna'),
  ev('09:10', 'action', 'Rentzel\'s officer offers terms; they compare watches, "a little past 9", and Roos asks for two hours (Roos; B13).', 'se-dalarna'),
  ev('11:05', 'captured', 'Surrenders with about 400 men to Rentzel, "the two hours having run out, so that it was past 11" (Roos; B13).', 'se-dalarna'),
]);
P('creutz', 'Carl Gustaf Creutz', 'Major general, the right wing of horse', 'se', [['p20:30', 'se-livreg']], [
  ev('05:35', 'action', 'Chases the Russian horse past the camp toward the Great Ravine until Rehnskiöld calls him back (B8).', 'se-livreg'),
]);
P('hamilton', 'Hugo Johan Hamilton', 'Major general, the left wing of horse', 'se', [['p20:30', 'se-hamilton'], ['09:15', 'se-hamilton']], [
  ev('09:15', 'captured', 'Taken at the edge of the Budyshchi wood (sv Wikipedia; B18).', 'se-hamilton'),
]);
P('max-wurttemberg', 'Prince Maximilian Emanuel of Württemberg', 'Volunteer, colonel of the Skånska ständers dragoons', 'se', [['p20:30', 'se-hamilton'], ['09:20', 'se-hamilton']], [
  ev('08:55', 'action', 'Takes five standards, then has to give way (sv Wikipedia; B18).', 'se-hamilton'),
  ev('09:20', 'captured', 'Captured; Peter returned his sword that afternoon. He died at Dubno in September.', 'se-hamilton'),
]);
P('sparre', 'Axel Sparre', 'Major general; with the Västmanland regiment', 'se', [['p20:30', 'se-vastmanland']], [
  ev('06:45', 'action', 'Sent back with Västmanland and Hielm\'s dragoons to look for Roos; reports that Roos "stands in a wood and defends himself well" (Gyllenkrok; B11).', 'se-vastmanland'),
]);
P('lagercrona', 'Anders Lagercrona', 'Major general, leading the 4th infantry column', 'se', [['p20:30', 'se-kalmar'], ['06:45', 'se-kalmar'], ['07:00', 'se-vastmanland'], ['08:00', 'se-vastmanland'], ['08:20', 'se-kalmar'], ['08:55', 'se-kalmar'], ['09:20', [-400, 600]], ['10:40', [-2000, -2400]], ['12:30', [-3000, -4800]]]);
P('stackelberg', 'Berndt Otto Stackelberg', 'Major general; led Västerbotten at the first redoubt, then with Uppland', 'se', [['p20:30', 'se-uppland'], ['04:00', 'se-vasterbotten'], ['04:30', 'se-vasterbotten'], ['05:00', 'se-uppland'], ['08:50', 'se-uppland']], [
  ev('04:10', 'action', 'With the two Västerbotten battalions takes the nearest redoubt (Roos; B6).', 'se-vasterbotten'),
  ev('08:50', 'captured', 'The first general taken, by the Russian list (Obstoiatel\'naia reliatsiia; B21).', 'se-uppland'),
]);
P('siegroth', 'Gustaf Henrik von Siegroth', 'Colonel of the Dalarna regiment', 'se', [['p20:30', 'se-dalarna'], ['05:00', 'se-dalarna'], ['05:05', add(L[2], [0, -110])]], [
  ev('05:00', 'wounded', 'Mortally wounded before the great redoubt (Roos; B7).', add(L[2], [0, -110])),
]);
P('schlippenbach', 'Wolmar Anton von Schlippenbach', 'Major general of horse; rode between Roos and the army', 'se', [['p20:30', 'se-livreg'], ['06:00', 'se-livreg'], ['06:40', [700, -800]], ['07:10', [700, -800]]], [
  ev('07:10', 'captured', 'Taken by the Russian horse going for Roos (the day-book; B12).', [700, -800]),
]);
P('torstensson', 'Anders Torstensson', 'Colonel of the Nyland horse', 'se', [['p20:30', 'se-nyland'], ['08:50', 'se-nyland']], [
  ev('08:50', 'killed', 'Killed charging a square with two squadrons (Gyllenkrok\'s plan; sv Wikipedia; B18).', 'se-nyland'),
]);
P('appelgren', 'Anders Appelgren', 'Colonel of the Östergötland regiment', 'se', [['p20:30', 'se-ostergotland'], ['08:36', 'se-ostergotland']], [
  ev('08:36', 'wounded', 'Wounded, and later captured, as his regiment is lapped by the long Russian line (Gyllenkrok; sv Wikipedia).', 'se-ostergotland'),
]);
P('gyllenkrok', 'Axel Gyllenkrok', 'Quartermaster general', 'se', [['p20:30', 'se-narke-2']], [
  ev('06:35', 'action', 'Leads the Närke battalion over the little marsh and drives Cossacks out of the orchards with 50 men (Gyllenkrok; B11).', 'se-narke-2'),
]);
P('mazepa', 'Ivan Mazepa', 'Hetman of the Cossacks who had gone over to the Swedes', 'se', [['p20:30', 'ua-cossacks']]);
P('koltza', 'Sandul Koltza', 'Colonel of the Vallacks', 'se', [['p20:30', 'se-vallacks']]);
P('cronman', 'Johan Cronman', 'Colonel of the Kronoberg regiment, in the siege works', 'se', [['p20:30', 'se-siege']]);
P('kruse', 'Carl Gustaf Kruse', 'Major general, with the horse at the baggage', 'se', [['p20:30', 'se-baggage']]);
P('ducker', 'Carl Gustaf Dücker', 'Colonel of dragoons, leading the 4th cavalry column', 'se', [['p20:30', 'se-ducker']]);
P('horn', 'Gustaf Horn', 'Colonel of the Norra Skånska horse', 'se', [['p20:30', 'se-horn'], ['09:05', 'se-horn']], [ev('09:05', 'captured', 'Captured (ru Wikipedia).', 'se-horn')]);
P('taube', 'Gustaf Adam Taube', 'Colonel of dragoons, leading the 3rd cavalry column', 'se', [['p20:30', 'se-taube'], ['09:10', 'se-taube']], [ev('09:10', 'captured', 'Captured (sv Wikipedia).', 'se-taube')]);

P('peter', 'Peter I, tsar of Russia', 'Tsar; colonel of the Preobrazhensky Guards, in command of the army', 'ru', [
  ['p20:30', 'ru-camp-reserve'], ['06:50', 'ru-camp-reserve'], ['07:00', [1300, 2000]], ['07:50', [1300, 2000]], ['08:15', 'ru-repnin-2'], ['08:33', 'ru-repnin-2'], ['08:38', 'ru-novgorod-2'], ['09:00', 'ru-novgorod-2'], ['09:40', [700, 2000]], ['12:00', [700, 2000]], ['12:50', [1950, 1250]],
], [
  ev('07:00', 'action', 'At a council held on horseback decides to march out and attack the Swedes in the field (Hallart; B14).', [1300, 2000]),
  ev('08:38', 'action', 'Leads the Novgorod regiment\'s 2nd battalion in person into the gap the Guard has broken (the day-book; B16).', 'ru-novgorod-2'),
  ev('08:45', 'action', 'His hat is shot through and a musket ball found in his saddle-tree (Peter\'s Journal). The ball said to have struck the cross on his breast is a later story.', 'ru-novgorod-2'),
  ev('12:50', 'action', 'A thanksgiving service and salutes; at his feast in the tent he drinks to the health of his Swedish "teachers in the art of war" and gives Rehnskiöld and Prince Max back their swords (Artamonov p. 425; sv Wikipedia).', [1950, 1250]),
]);
P('menshikov', 'Alexander Menshikov', 'General of cavalry', 'ru', [['p20:30', 'ru-menshikov-1'], ['05:45', 'ru-menshikov-1'], ['06:00', 'ru-heinske'], ['07:30', 'ru-heinske'], ['08:00', 'ru-menshikov-1']], [
  ev('04:50', 'action', 'Two horses wounded under him in the fight between the redoubts; asks Peter for infantry rather than draw back, the fronts "only forty sazhens" apart (the day-book; B8).', 'ru-menshikov-1'),
  ev('07:10', 'action', 'With Rentzel and Heinske against the Swedish battalions in the wood (the day-book; B12).', 'ru-heinske'),
]);
P('sheremetev', 'Boris Sheremetev', 'Field marshal, in nominal command of the infantry', 'ru', [['p20:30', 'ru-golitsyn-2']], [
  ev('09:20', 'action', 'Receives Rehnskiöld\'s sword (sv Wikipedia).', 'ru-golitsyn-2'),
]);
P('repnin', 'Anikita Repnin', 'General, the centre division', 'ru', [['p20:30', 'ru-repnin-1a']]);
P('golitsyn', 'Mikhail Golitsyn', 'Lieutenant general, the Guards division', 'ru', [['p20:30', 'ru-guards-1']]);
P('hallart', 'Ludwig Nikolaus von Hallart', 'Lieutenant general, the left division', 'ru', [['p20:30', 'ru-hallart-1b']]);
P('bauer', 'Rudolph Felix Bauer', 'Lieutenant general, the right wing of dragoons', 'ru', [['p20:30', 'ru-bauer-1']]);
P('ronne', 'Carl Ewald von Rönne', 'Lieutenant general of dragoons', 'ru', [['p20:30', 'ru-menshikov-1'], ['05:00', 'ru-menshikov-1'], ['05:30', [1900, 1500]]], [
  ev('05:00', 'wounded', 'Wounded in the fight between the redoubts (the day-book; B8).', 'ru-menshikov-1'),
]);
P('bruce', 'Jacob Bruce', 'Lieutenant general, the artillery', 'ru', [['p20:30', 'ru-camp-reserve'], ['07:40', 'ru-camp-reserve'], ['07:45', 'ru-guns-n']]);
P('rentzel', 'Samuel Rentzel', 'Lieutenant general; five battalions against Roos', 'ru', [['p20:30', 'ru-rentzel']], [
  ev('11:20', 'action', 'Takes Roos\'s surrender at the Guards\' redoubt (Roos; B13).', 'ru-rentzel'),
]);
P('heinske', 'Johann Heinske', 'Major general of dragoons', 'ru', [['p20:30', 'ru-heinske']]);
P('volkonsky', 'Grigory Volkonsky', 'Major general; six dragoon regiments with Skoropadsky', 'ru', [['p20:30', 'ru-volkonsky']]);
P('golovin', 'Ivan Golovin', 'Colonel; three battalions to the monastery', 'ru', [['p20:30', 'ru-golovin']]);
P('kelin', 'Aleksei Kelin', 'Colonel, commandant of Poltava', 'ru', [['p20:30', 'ru-kelin']], [
  ev('09:40', 'action', 'Takes Piper\'s surrender at the town (sv Wikipedia).', 'ru-kelin'),
]);
P('gunther', 'Ivan Günther', 'Major general, colonel of artillery; the reserve in the camp', 'ru', [['p20:30', 'ru-camp-reserve']]);
P('aigustov', 'Savva Aigustov', 'Brigadier over the redoubt garrisons', 'ru', [['p20:30', 'ru-l2']]);
P('skoropadsky', 'Ivan Skoropadsky', 'Hetman of the Cossacks loyal to the tsar', 'ru', [['p20:30', 'ua-skoropadsky']]);

// ---- Print: units (carrying frontage and depth on; a column turning into a line deploys in its last minutes), then people.
const DEPLOY = 4;
const wet = (() => { const m = JSON.parse(readFileSync(new URL('downloads/wet.json', import.meta.url), 'utf8')), b = readFileSync(new URL('downloads/wet.bin', import.meta.url));
  return ([lon, lat]) => { const i = Math.floor(((lon - m.frame.w) / (m.frame.e - m.frame.w)) * m.nx), j = Math.floor(((m.frame.n - lat) / (m.frame.n - m.frame.s)) * m.ny); return i >= 0 && j >= 0 && i < m.nx && j < m.ny && b[j * m.nx + i]; }; })();
const fmt = ([lon, lat]) => `[${lon.toFixed(5)}, ${lat.toFixed(5)}]`;
const out = [];
for (const u of units) {
  out.push(`  - id: ${u.id}\n    side: ${u.side}\n    name: ${JSON.stringify(u.name)}\n    short: ${JSON.stringify(u.short)}\n    type: ${u.type}\n    echelon: ${u.echelon}\n    strength: ${u.strength}${u.commander ? `\n    commander: ${u.commander}` : ''}\n    track:`);
  let fr = null, d = null;
  const pts = u.pts.map(([t, at, facing, f, dd, state, note, strength]) => { if (f != null) fr = f; if (dd != null) d = dd; return { m: minutes(t), at, facing, fr, d, state, note, strength }; });
  const all = [];
  pts.forEach((p, i) => {
    const q = pts[i - 1];
    if (q && (q.d > q.fr) !== (p.d > p.fr) && p.m - q.m > 2 * DEPLOY) {
      all.push(q.d > q.fr ? { ...q, m: p.m - DEPLOY, at: p.at, facing: p.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null }
        : { ...p, m: q.m + DEPLOY, at: q.at, facing: q.facing, state: q.state === 'formed' ? 'moving' : q.state, note: null, strength: null });
    }
    all.push(p);
  });
  all.forEach((p, i) => { const n = all[i + 1]; if (n && p.state === 'formed' && dist(p.at, n.at) > 60) p.state = 'moving'; });
  all.forEach((p, i) => { if (p.facing == null) { const n = all.slice(i + 1).find((x) => dist(x.at, p.at) > 5); const b = all[i - 1]; p.facing = Math.round(n ? bearing(p.at, n.at) : b ? b.facing : 0); } });
  let last = -Infinity;
  for (const p of all) {
    if (p.m <= last) warn(`${u.id} ${hhmm(((p.m % 1440) + 1440) % 1440)}: out of time order`);
    last = p.m;
    const ll = LL(p.at);
    if (wet(ll) && p.state !== 'gone') warn(`${u.id} ${hhmm(((p.m % 1440) + 1440) % 1440)}: in the river`);
    out.push(`      - { t: "${stamp(p.m)}", at: ${fmt(ll)}, facing: ${((Math.round(p.facing) % 360) + 360) % 360}, frontage_m: ${Math.round(p.fr)}, depth_m: ${Math.round(p.d)}, state: ${p.state}${p.strength != null ? `, strength: ${p.strength}` : ''}${p.note ? `, note: ${JSON.stringify(p.note)}` : ''} }`);
  }
}
const pout = [];
for (const p of people) {
  pout.push(`  - id: ${p.id}\n    name: ${JSON.stringify(p.name)}\n    role: ${JSON.stringify(p.role)}\n    side: ${p.side}\n    track:`);
  let last = -Infinity;
  for (const [t, w] of p.track) { if (minutes(t) <= last) warn(`${p.id} ${t}: out of time order`); last = minutes(t); pout.push(`      - { t: "${stamp(minutes(t))}", ${typeof w === 'string' ? `with: ${w}` : `at: ${fmt(LL(w))}`} }`); }
  if (p.events.length) { pout.push('    events:'); for (const [t, kind, text, at] of p.events) pout.push(`      - { t: "${stamp(minutes(t))}", kind: ${kind}, text: ${JSON.stringify(text)}${at ? `, at: ${fmt(LL(at))}` : ''} }`); }
}
console.log(JSON.stringify({ units: out.join('\n'), people: pout.join('\n') }));
warn(`${units.length} units, ${people.length} people`);
