// Game loop: hunt lies in either twin, turn the sun ring to
// swing honest things, read the clue log, accuse one
// enameller before Master Glazier Voss locks up at dusk.
import { plateAt, PLATES, DIFFERENCES, KINDS, GARDENS, RING_STOPS, DAWNS, LIES_PER_PLATE, SUSPECTS } from "./catalogue.js";
import { paintTwin } from "./scene.js";
import { bindRingSlider, ringLabel, DAWN_ANGLE } from "./ring.js";
import { tallyClues, resolveAccusation, suspectCardHTML } from "./accusation.js";
import { clueLogHTML, lieName } from "./clue-log.js";
import { codexHTML, resultsHTML } from "./codex.js";

const $ = (id) => document.getElementById(id);
const state = { plate: null, found: new Set(), order: [], angle: 0.45,
  seconds: 180, streak: 0, lanterns: 6, accused: null, verdict: "",
  paused: false, over: false, blinkAt: 0, score: 0, ticking: true };
const shot = new URLSearchParams(location.search).get("shot");

function findCoverPlate() {
  for (let i = 0; i < PLATES; i++) {
    const p = plateAt(i);
    if (p.culprit.id !== "mara") continue;
    if (!p.lies.some((l) => l.family === "frozen" && l.anchor.id === "lanternR")) continue;
    if (p.lies.filter((l) => l.family === "colour").length >= 8) return p;
  }
  return plateAt(7);
}
function pickFound(plate, spec) {
  const out = [];
  for (const [family, n] of spec) {
    let got = 0;
    plate.lies.forEach((lie, i) => {
      if (got < n && lie.family === family && !out.includes(i)) { out.push(i); got++; }
    });
  }
  return out;
}
function loadPlate(plate, foundIdx = []) {
  state.plate = plate; state.found = new Set(foundIdx); state.order = [...foundIdx];
  state.accused = null; state.verdict = ""; state.over = false; state.paused = false;
  $("overlay").hidden = true;
  render();
}
function toast(msg, ms = 2600) {
  const el = $("toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), ms);
}
function fmt(s) { return `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, "0")}`; }
function render() {
  const p = state.plate;
  paintTwin($("left").getContext("2d"), p, "left", state.angle, state.found, state.blinkAt);
  paintTwin($("right").getContext("2d"), p, "right", state.angle, state.found, state.blinkAt);
  const left = LIES_PER_PLATE - state.found.size;
  $("left-count").textContent = left;
  $("found-count").textContent = `FOUND ${state.found.size}/${LIES_PER_PLATE}`;
  $("timer").textContent = fmt(state.seconds);
  $("timer").style.color = state.seconds <= 30 ? "#ff8fa3" : "#fff3c4";
  $("streak").textContent = `STREAK ×${state.streak}`;
  $("lanterns").textContent = `LANTERNS ${"●".repeat(state.lanterns)}${"○".repeat(6 - state.lanterns)}`;
  const pct = ((state.angle + 1) / 2) * 100;
  $("ring-knob").style.left = `${pct}%`;
  $("ring-ghost").style.left = `${((DAWN_ANGLE + 1) / 2) * 100}%`;
  $("ring-state").textContent = `${ringLabel(state.angle)} ☾`;
  const { tally } = tallyClues(p, state.found);
  $("suspects").innerHTML = SUSPECTS.map((s) =>
    suspectCardHTML(s, tally[s.id], state.accused, !!state.accused || state.over)).join("");
  $("clue-log").innerHTML = clueLogHTML(p, state.order.slice(-4));
  $("scale-strip").textContent =
    `${p.garden} · plate ${(p.index + 1).toLocaleString()} — ${GARDENS.length} gardens × ${RING_STOPS} ring stops × ${DAWNS} dawns = ${PLATES.toLocaleString()} plates · ${DIFFERENCES.toLocaleString()} differences · ${KINDS} kinds of lie`;
  document.querySelectorAll("[data-accuse]").forEach((b) =>
    b.addEventListener("click", () => accuse(b.dataset.accuse)));
}
function accuse(id) {
  if (state.accused || state.over) return;
  state.accused = id;
  const r = resolveAccusation(state.plate, id);
  state.verdict = r.message;
  if (r.right) { state.seconds += 60; state.score += 500; }
  else { state.seconds = Math.max(0, state.seconds - 45); state.lanterns = Math.max(0, state.lanterns - 2); state.streak = 0; }
  toast(r.message, 4200);
  if (state.lanterns === 0 || state.seconds === 0) finish();
  render();
}
function finish() {
  if (state.over) return;
  state.over = true;
  const ov = $("overlay");
  ov.innerHTML = resultsHTML(state.plate, state.found, state.accused, state.verdict, state.score);
  ov.hidden = false; render();
}
function clickTwin(canvas, e) {
  if (state.over || state.paused) return;
  const r = canvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 478;
  const y = ((e.clientY - r.top) / r.height) * 372;
  const i = state.plate.lies.findIndex((lie, idx) =>
    !state.found.has(idx) && Math.hypot(lie.anchor.x - x, lie.anchor.y - y) <= lie.anchor.r + 12);
  if (i >= 0) {
    state.found.add(i); state.order.push(i); state.streak++;
    state.score += 100 + state.streak * 10;
    toast(`Lie ${i + 1} exposed: ${lieName(state.plate.lies[i])}. Streak ×${state.streak}.`);
    if (state.found.size === LIES_PER_PLATE) { state.score += state.seconds * 2; finish(); }
  } else {
    state.seconds = Math.max(0, state.seconds - 8); state.streak = 0;
    toast("Honest enamel. −8s, streak lost.");
    if (state.seconds === 0) finish();
  }
  render();
}
$("left").addEventListener("click", (e) => clickTwin($("left"), e));
$("right").addEventListener("click", (e) => clickTwin($("right"), e));
bindRingSlider($("ring-slider"), state, render);
function tool(name) {
  if (state.over) return;
  if (name === "hint") {
    const i = state.plate.lies.findIndex((_, idx) => !state.found.has(idx));
    if (i >= 0) { state.seconds = Math.max(0, state.seconds - 20);
      toast(`Hint −20s: study the ${state.plate.lies[i].anchor.name}.`); }
  }
  if (name === "blink") { state.seconds = Math.max(0, state.seconds - 30);
    state.blinkAt = Date.now(); toast("Blink −30s: every lie flickers gold once.");
    setTimeout(render, 950); }
  if (name === "pause") {
    state.paused = !state.paused;
    const ov = $("overlay");
    ov.innerHTML = `<h2>PAUSED</h2><p class="verdict">The ring rests at ${ringLabel(state.angle)}.
      ${LIES_PER_PLATE - state.found.size} lies left, ${fmt(state.seconds)} to dusk.</p>
      <p class="codex-note">Click or press 3 to resume · C codex · N next plate</p>`;
    ov.hidden = !state.paused;
  }
  render();
}
document.querySelectorAll("[data-tool]").forEach((b) =>
  b.addEventListener("click", () => tool(b.dataset.tool)));
$("overlay").addEventListener("click", () => {
  if (state.paused) tool("pause"); else if (!state.over) $("overlay").hidden = true;
});
window.addEventListener("keydown", (e) => {
  if (e.key === "1") tool("hint");
  if (e.key === "2") tool("blink");
  if (e.key === "3") tool("pause");
  if (e.key.toLowerCase() === "c") {
    const ov = $("overlay");
    ov.innerHTML = codexHTML(state.plate); ov.hidden = !ov.hidden;
  }
  if (e.key.toLowerCase() === "n") {
    state.seconds = 180; state.streak = 0; state.lanterns = 6; state.score = 0;
    loadPlate(plateAt(Math.floor(Math.random() * PLATES)));
  }
  if (e.key.toLowerCase() === "r") {
    state.seconds = 180; state.streak = 0; state.lanterns = 6;
    loadPlate(state.plate);
  }
});
setInterval(() => {
  if (!state.ticking || state.paused || state.over) return;
  state.seconds = Math.max(0, state.seconds - 1);
  if (state.seconds === 0) finish(); else render();
}, 1000);

// Deterministic screenshot states: real renders of this code,
// mid-hunt, never a cold menu.
const cover = findCoverPlate();
if (shot === "cover") {
  state.ticking = false; state.angle = 0.55; state.seconds = 161;
  state.streak = 5; state.lanterns = 6; state.score = 750;
  const foundCover = pickFound(cover, [["colour", 3], ["count", 1]]);
  foundCover.push(cover.lies.findIndex((l) => l.anchor.id === "lanternR"));
  loadPlate(cover, foundCover);
} else if (shot === "hunt2") {
  state.ticking = false; state.angle = -0.25; state.seconds = 118;
  state.streak = 8; state.lanterns = 4; state.score = 1240;
  const p = plateAt(cover.index + 1400);
  loadPlate(p, pickFound(p, [[p.culprit.family, 5], ["frozen", 2], ["letter", 1]]).slice(0, 8));
  $("callout-honest").style.display = "none"; $("callout-frozen").style.display = "none";
} else if (shot === "codex") {
  state.ticking = false; state.angle = 0.2; state.seconds = 143; state.streak = 3;
  loadPlate(cover, pickFound(cover, [["colour", 2], ["frozen", 1]]));
  const ov = $("overlay"); ov.innerHTML = codexHTML(cover); ov.hidden = false;
} else if (shot === "results") {
  state.ticking = false; state.angle = 0.8; state.seconds = 74;
  state.streak = 11; state.lanterns = 6; state.score = 2680;
  loadPlate(cover, cover.lies.map((_, i) => i));
  state.accused = cover.culprit.id;
  state.verdict = resolveAccusation(cover, cover.culprit.id).message;
  state.over = true;
  const ov = $("overlay");
  ov.innerHTML = resultsHTML(cover, state.found, state.accused, state.verdict, state.score);
  ov.hidden = false; render();
} else {
  loadPlate(plateAt(Math.floor(Math.random() * PLATES)));
}
