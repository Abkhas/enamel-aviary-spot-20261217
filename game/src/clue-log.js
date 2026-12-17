// The clue log names every exposed lie and its kind, in the
// order found, so the accusation tally can be read at a glance
// on the cover -- not hidden below the fold.
import { FAMILY_LABEL, SUSPECTS } from "./catalogue.js";
export function clueEntries(plate, foundOrder) {
  return foundOrder.map((i) => {
    const lie = plate.lies[i];
    const owner = SUSPECTS.find((s) => s.family === lie.family);
    return { n: i + 1, anchor: lie.anchor.name, family: lie.family,
      label: FAMILY_LABEL[lie.family], owner: owner ? owner.short : "FROZEN" };
  });
}
export function clueLogHTML(plate, foundOrder) {
  const entries = clueEntries(plate, foundOrder);
  if (!entries.length) return `<span class="clue-empty">Clue log empty — expose a lie to sign its family.</span>`;
  return entries.map((e) =>
    `<span class="clue"><b>${e.n}</b> ${e.anchor.replace("left ", "").replace("right ", "")} · ${e.label} → ${e.owner}</span>`).join("");
}
export function lieName(lie) {
  const what = {
    colour: "fired in the wrong enamel colour",
    count: "a piece added or dropped",
    letter: "relettered or mirrored",
    frozen: "frozen at dawn while honest things swung",
  }[lie.family];
  return `${lie.anchor.name} — ${what}`;
}
