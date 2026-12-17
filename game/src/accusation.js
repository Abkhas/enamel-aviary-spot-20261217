// ACCUSE THE ENAMELLER: the second deduction system. Every
// exposed lie signs its family in the clue log; the tally
// points at one of three named enamellers. Accusing is priced
// on the cover: wrong costs 45 seconds and 2 lanterns, right
// wins 60 seconds and keeps the aviary open past dusk.
import { SUSPECTS, FAMILY_LABEL } from "./catalogue.js";
export const WRONG_ACCUSE = { seconds: 45, lanterns: 2 };
export const RIGHT_ACCUSE = { seconds: 60 };
export function tallyClues(plate, found) {
  const tally = Object.fromEntries(SUSPECTS.map((s) => [s.id, 0]));
  let frozen = 0;
  plate.lies.forEach((lie, i) => {
    if (!found.has(i)) return;
    const owner = SUSPECTS.find((s) => s.family === lie.family);
    if (owner) tally[owner.id]++; else frozen++;
  });
  return { tally, frozen };
}
export function leadingSuspect(plate, found) {
  const { tally } = tallyClues(plate, found);
  return SUSPECTS.reduce((a, b) => (tally[b.id] > tally[a.id] ? b : a));
}
export function resolveAccusation(plate, suspectId) {
  const right = plate.culprit.id === suspectId;
  return { right, culprit: plate.culprit,
    message: right
      ? `${plate.culprit.name} confesses: every ${FAMILY_LABEL[plate.culprit.family]} slip is theirs. +${RIGHT_ACCUSE.seconds}s, aviary stays open.`
      : `Wrong hand! -${WRONG_ACCUSE.seconds}s and ${WRONG_ACCUSE.lanterns} lanterns snuffed. The slips were ${plate.culprit.name}'s.` };
}
export function suspectCardHTML(suspect, count, accused, disabled) {
  const state = accused === suspect.id ? " accused" : "";
  return `<button class="suspect${state}" data-accuse="${suspect.id}" ${disabled ? "disabled" : ""}
    style="--hue:${suspect.hue}" title="Accuse ${suspect.name}: ${suspect.tell}">
    <span class="portrait">${suspect.initial}</span>
    <span class="sname">${suspect.short}</span>
    <span class="stell">${suspect.tell}</span>
    <span class="stally">${count} clue${count === 1 ? "" : "s"}</span>
  </button>`;
}
