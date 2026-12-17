// Codex of enamellers + atlas of aviaries. The atlas re-runs
// the catalogue audit live in the browser, so the scale strip
// on the cover is a measured count, not a claim.
import { GARDENS, RING_STOPS, DAWNS, PLATES, DIFFERENCES, KINDS, SUSPECTS, auditCatalogue } from "./catalogue.js";
export function codexHTML(plate) {
  const audit = auditCatalogue();
  const suspects = SUSPECTS.map((s) =>
    `<div class="codex-card" style="--hue:${s.hue}"><span class="portrait">${s.initial}</span>
     <b>${s.name}</b><span>${s.tell}</span></div>`).join("");
  const gardens = GARDENS.map((g, i) =>
    `<span class="garden${g === plate.garden ? " here" : ""}">${i + 1}. ${g}</span>`).join("");
  return `<h2>CODEX OF ENAMELLERS</h2><div class="codex-row">${suspects}</div>
    <p class="audit">Atlas audit, run live: ${GARDENS.length} gardens × ${RING_STOPS} ring stops ×
    ${DAWNS} dawns = <b>${PLATES.toLocaleString()} plates</b> · ${DIFFERENCES.toLocaleString()}
    differences · ${KINDS} kinds · unique signatures ${audit.unique.toLocaleString()}/${audit.plates.toLocaleString()}
    · kinds used ${audit.kindsUsed}/${audit.kinds} · nearest lies ${audit.minGap}px apart.</p>
    <div class="gardens">${gardens}</div>
    <p class="codex-note">Turn the sun ring: honest birds, lanterns, jets and shadows swing in both
    twins. A lie fired at dawn stays frozen. Count clue families, then accuse one enameller:
    wrong −45s and −2 lanterns, right +60s. Press C or click to return.</p>`;
}
export function resultsHTML(plate, found, accused, verdict, score) {
  const rows = plate.lies.map((lie, i) =>
    `<span class="result-row${found.has(i) ? " got" : " missed"}"><b>${i + 1}</b>
     ${lie.anchor.name} · ${lie.family}${found.has(i) ? "" : " (missed)"}</span>`).join("");
  return `<h2>${found.size === plate.lies.length ? "AVIARY SAVED" : "DUSK FALLS"} — ${plate.garden}</h2>
    <p class="verdict">${verdict || `The slips were ${plate.culprit.name}'s (${plate.culprit.tell}).`}</p>
    <p class="score">Found ${found.size}/${plate.lies.length} · score ${score} ·
    accused ${accused ? SUSPECTS.find((s) => s.id === accused).name : "nobody"} ·
    culprit ${plate.culprit.name}</p>
    <div class="result-rows">${rows}</div>
    <p class="codex-note">N next plate · R replay · C codex</p>`;
}
