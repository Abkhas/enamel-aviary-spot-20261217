// Catalogue of enamel aviaries: gardens, ring stops, dawns,
// anchors, lie stamps, suspects and the deterministic plate
// generator. Every scale number the game prints is derived
// here and audited by tools/verify.mjs, never claimed.
export const GARDENS = [
  "Aviary of Bells", "Cloisonne Court", "The Brass Orangery",
  "Lantern Row", "Voss's Winter Garden", "The Peacock Cloister",
  "Mara's Kiln Yard", "The Sun-Ring Terrace", "Tobin Ash Arcade",
  "Priya Sol Conservatory", "The Enamel Menagerie", "Fountain of Hours",
  "The Gilded Perch", "Nightingale Gallery", "The Copper Aviary",
  "Saffron Court", "The Verdigis Dome", "Kingfisher Hall",
  "The Mosaic Roost", "Amberlight Garden", "The Ivory Trellis",
  "Cobalt Cloister", "The Ruby Perch", "Jade Fountain Court",
  "The Opal Aviary", "Brasswing Terrace", "The Kiln-Glass Garden",
  "Heron Court", "The Finch Gallery", "Vermilion Row",
  "The Turquoise Dome", "Wren Hall", "The Gilt Orangery",
  "Magpie Court", "The Enamel Cloister", "Sunbird Terrace",
  "The Leaded Garden", "Cardinal Hall", "The Pearl Aviary",
  "Ochre Court", "The Night Roost", "The Final Aviary",
];
export const RING_STOPS = 28;
export const DAWNS = 12;
export const LIES_PER_PLATE = 14;
export const PLATES = GARDENS.length * RING_STOPS * DAWNS;
export const DIFFERENCES = PLATES * LIES_PER_PLATE;

// Three enamellers work the kilns. Each leaves one family of
// slip, so the clue log is a real deduction: count the families
// you expose, then accuse. Master Glazier Voss locks the
// aviary at dusk if you name the wrong hand.
export const SUSPECTS = [
  { id: "mara", name: "Mara Vane", short: "MARA", family: "colour",
    tell: "colour swaps", hue: "#c73e5a", initial: "M" },
  { id: "tobin", name: "Tobin Ash", short: "TOBIN", family: "count",
    tell: "piece counts", hue: "#2e7d6b", initial: "T" },
  { id: "priya", name: "Priya Sol", short: "PRIYA", family: "letter",
    tell: "reletter/mirror", hue: "#315fa8", initial: "P" },
];
export const FAMILY_LABEL = {
  colour: "colour-swap", count: "piece-count", letter: "reletter/mirror",
  frozen: "frozen",
};

// Anchors: fixed enamel objects in a 478x372 twin. x,y is the
// click centre; stamps are the lie kinds that object can carry.
export const ANCHORS = [
  { id: "sun", name: "sun disc", x: 74, y: 62, r: 30, stamps: ["colour", "frozen", "letter"] },
  { id: "bell", name: "dawn bell", x: 404, y: 58, r: 26, stamps: ["colour", "count", "frozen"] },
  { id: "sign", name: "aviary sign", x: 239, y: 44, r: 34, stamps: ["letter", "colour"] },
  { id: "lanternL", name: "left lantern", x: 52, y: 138, r: 24, stamps: ["frozen", "colour", "count"] },
  { id: "lanternR", name: "right lantern", x: 426, y: 138, r: 24, stamps: ["frozen", "colour", "count"] },
  { id: "birdA", name: "kingfisher", x: 128, y: 118, r: 26, stamps: ["colour", "frozen", "letter"] },
  { id: "birdB", name: "cardinal", x: 348, y: 112, r: 26, stamps: ["colour", "frozen", "count"] },
  { id: "birdC", name: "wren", x: 238, y: 128, r: 22, stamps: ["colour", "count", "frozen"] },
  { id: "treeL", name: "left enamel tree", x: 96, y: 212, r: 34, stamps: ["colour", "count"] },
  { id: "treeR", name: "right enamel tree", x: 382, y: 212, r: 34, stamps: ["colour", "count"] },
  { id: "fountain", name: "fountain jet", x: 239, y: 238, r: 34, stamps: ["frozen", "colour", "count"] },
  { id: "cat", name: "kiln cat", x: 150, y: 322, r: 26, stamps: ["colour", "letter", "count"] },
  { id: "can", name: "watering can", x: 330, y: 322, r: 26, stamps: ["colour", "letter", "count"] },
  { id: "hive", name: "brass beehive", x: 62, y: 300, r: 26, stamps: ["count", "colour"] },
  { id: "gate", name: "garden gate", x: 239, y: 330, r: 30, stamps: ["letter", "count", "colour"] },
  { id: "flowersL", name: "left flower bed", x: 128, y: 282, r: 28, stamps: ["colour", "count"] },
  { id: "flowersR", name: "right flower bed", x: 352, y: 282, r: 28, stamps: ["colour", "count"] },
  { id: "peacock", name: "peacock fan", x: 176, y: 186, r: 30, stamps: ["count", "colour", "letter"] },
  { id: "owl", name: "clock owl", x: 306, y: 182, r: 26, stamps: ["letter", "frozen", "colour"] },
  { id: "kite", name: "paper kite", x: 168, y: 66, r: 24, stamps: ["colour", "letter", "frozen"] },
  { id: "moon", name: "moon tile", x: 316, y: 62, r: 24, stamps: ["colour", "letter"] },
  { id: "boat", name: "pond boat", x: 196, y: 296, r: 26, stamps: ["colour", "count", "frozen"] },
  { id: "duck", name: "pond duck", x: 286, y: 298, r: 24, stamps: ["count", "colour"] },
  { id: "mushroom", name: "enamel mushrooms", x: 416, y: 318, r: 24, stamps: ["count", "colour"] },
  { id: "ladder", name: "kiln ladder", x: 36, y: 224, r: 24, stamps: ["count", "letter"] },
  { id: "window", name: "round window", x: 442, y: 224, r: 24, stamps: ["colour", "letter"] },
  { id: "banner", name: "guild banner", x: 239, y: 92, r: 26, stamps: ["letter", "colour"] },
  { id: "eggs", name: "nest of eggs", x: 104, y: 166, r: 22, stamps: ["count", "colour"] },
  { id: "key", name: "brass key", x: 376, y: 166, r: 22, stamps: ["letter", "colour", "count"] },
  { id: "teapot", name: "enamel teapot", x: 196, y: 338, r: 22, stamps: ["colour", "count"] },
  { id: "snail", name: "garden snail", x: 288, y: 340, r: 22, stamps: ["colour", "letter"] },
  { id: "star", name: "brass star", x: 239, y: 162, r: 22, stamps: ["colour", "frozen", "count"] },
];
export const KINDS = ANCHORS.reduce((n, a) => n + a.stamps.length, 0);

export function hashSeed(n) {
  let h = (n * 2654435761) >>> 0;
  h ^= h >>> 15; h = (h * 2246822519) >>> 0; h ^= h >>> 13;
  return h >>> 0;
}
export function rngFrom(seed) {
  let s = hashSeed(seed + 1) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// One plate: a garden, a ring stop and a dawn pick the culprit
// and 14 lies. Eight lies carry the culprit's family so the
// clue tally genuinely points at one enameller; the rest are
// frozen-at-dawn and decoy families. Deterministic per index.
export function plateAt(index) {
  const garden = index % GARDENS.length;
  const stop = Math.floor(index / GARDENS.length) % RING_STOPS;
  const dawn = Math.floor(index / (GARDENS.length * RING_STOPS)) % DAWNS;
  const rnd = rngFrom(index * 97 + 13);
  const culprit = SUSPECTS[Math.floor(rnd() * 3)];
  const pool = [...ANCHORS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const lies = [];
  const used = new Set();
  const take = (family) => {
    const a = pool.find((p) => !used.has(p.id) && p.stamps.includes(family));
    if (!a) return false;
    used.add(a.id);
    lies.push({ anchor: a, family, kind: `${a.id}:${family}` });
    return true;
  };
  for (let i = 0; i < 8; i++) take(culprit.family);
  for (let i = 0; i < 3; i++) take("frozen");
  const others = SUSPECTS.filter((s) => s.id !== culprit.id);
  take(others[0].family); take(others[1].family); take(culprit.family);
  for (const a of pool) {
    if (lies.length >= LIES_PER_PLATE) break;
    if (!used.has(a.id)) { used.add(a.id); lies.push({ anchor: a, family: a.stamps[0], kind: `${a.id}:${a.stamps[0]}` }); }
  }
  return { index, garden: GARDENS[garden], gardenIdx: garden, stop, dawn,
    culprit, lies: lies.slice(0, LIES_PER_PLATE) };
}
export function auditCatalogue() {
  const seen = new Set(); const kinds = new Set(); let minGap = 1e9;
  for (let i = 0; i < PLATES; i++) {
    const p = plateAt(i);
    seen.add(p.lies.map((l) => l.kind).sort().join("|") + "@" + p.gardenIdx + ":" + p.stop + ":" + p.dawn);
    for (const l of p.lies) kinds.add(l.kind);
    if (i % 37 === 0) for (const a of p.lies) for (const b of p.lies) {
      if (a !== b) minGap = Math.min(minGap, Math.hypot(a.anchor.x - b.anchor.x, a.anchor.y - b.anchor.y));
    }
  }
  return { plates: PLATES, unique: seen.size, kindsUsed: kinds.size, kinds: KINDS, minGap: Math.round(minGap) };
}
