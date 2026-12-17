// Audit the catalogue: every plate unique, every kind used,
// culprit family really is the plurality clue on every plate.
import { auditCatalogue, plateAt, PLATES, DIFFERENCES, KINDS, SUSPECTS } from "../game/src/catalogue.js";
const a = auditCatalogue();
let plurality = 0;
for (let i = 0; i < PLATES; i += 7) {
  const p = plateAt(i);
  const counts = {};
  for (const l of p.lies) counts[l.family] = (counts[l.family] || 0) + 1;
  const best = Object.entries(counts).sort((x, y) => y[1] - x[1])[0];
  if (best[0] === p.culprit.family && best[1] >= 8) plurality++;
}
const sampled = Math.ceil(PLATES / 7);
console.log(`plates ${a.plates} unique ${a.unique} kinds ${a.kindsUsed}/${a.kinds} minGap ${a.minGap}px`);
console.log(`differences ${DIFFERENCES} kindsTotal ${KINDS} suspects ${SUSPECTS.map((s) => s.name).join(", ")}`);
console.log(`culprit-family plurality ${plurality}/${sampled} sampled plates`);
if (a.unique !== a.plates || a.kindsUsed !== a.kinds || plurality !== sampled) {
  console.error("VERIFY FAIL"); process.exit(1);
}
console.log("VERIFY PASS");
