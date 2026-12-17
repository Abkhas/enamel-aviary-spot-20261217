// TURN THE SUN RING: the signature mechanic. Dragging the
// brass ring swings every honest thing in BOTH twins -- sun
// rays rotate, lanterns sway, birds tilt on their perches,
// fountain jets bend, shadows slide. A forged lie was fired
// at dawn and stays frozen at the dawn angle, so scrubbing
// the ring exposes it. angle is -1 (dawn) .. +1 (dusk).
export const DAWN_ANGLE = -0.85;
export function honestAngle(angle, lie) {
  return lie && lie.family === "frozen" ? DAWN_ANGLE : angle;
}
export function sway(angle, phase = 0) {
  return Math.sin(angle * 2.2 + phase) * 10;
}
export function shadowShift(angle) { return angle * 26; }
export function rayRotation(angle) { return angle * 0.9; }
export function jetBend(angle) { return angle * 34; }
export function birdTilt(angle, phase = 0) {
  return Math.sin(angle * 3 + phase) * 0.22;
}
export function ringLabel(angle) {
  if (angle < -0.55) return "DAWN";
  if (angle < -0.15) return "MORNING";
  if (angle < 0.25) return "NOON";
  if (angle < 0.65) return "AFTERNOON";
  return "DUSK";
}
export function bindRingSlider(el, state, redraw) {
  const set = (clientX) => {
    const r = el.getBoundingClientRect();
    state.angle = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
    redraw();
  };
  el.addEventListener("pointerdown", (e) => { el.setPointerCapture(e.pointerId); set(e.clientX); });
  el.addEventListener("pointermove", (e) => { if (e.buttons) set(e.clientX); });
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { state.angle = Math.max(-1, state.angle - 0.08); redraw(); }
    if (e.key === "ArrowRight") { state.angle = Math.min(1, state.angle + 0.08); redraw(); }
  });
}
