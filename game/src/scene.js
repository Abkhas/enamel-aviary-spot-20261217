// Painting one enamel twin. The backdrop is identical on both
// panels by construction, so every visible difference is a
// clickable lie. Honest objects move with the sun ring; a
// frozen lie keeps its dawn angle (see ring.js).
import { ENAMEL as E, circle, enamelCell, enamelText, leadingGrid, archFrame, rivet } from "./enamel.js";
import { honestAngle, sway, shadowShift, rayRotation, jetBend, birdTilt } from "./ring.js";
import { rngFrom } from "./catalogue.js";

const ALT = { [E.ruby]: E.cobalt, [E.cobalt]: E.ruby, [E.jade]: E.amber,
  [E.amber]: E.violet, [E.leaf]: E.ruby, [E.water]: E.violet };
const swap = (c, lie) => (lie && lie.family === "colour" ? (ALT[c] || E.ruby) : c);

function backdrop(ctx, w, h, gardenIdx) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, E.skyTop); g.addColorStop(0.45, E.skyMid); g.addColorStop(1, E.skyLow);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // arched kiln windows behind the garden
  for (let i = 0; i < 5; i++) {
    const x = 52 + i * 94;
    enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(x - 34, 250);
      ctx.lineTo(x - 34, 96); ctx.quadraticCurveTo(x, 30, x + 34, 96);
      ctx.lineTo(x + 34, 250); ctx.closePath(); },
      i % 2 ? "rgba(49,95,168,0.20)" : "rgba(199,62,90,0.16)", 2);
  }
  // rolling enamel hills and lawn
  enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(0, 238);
    ctx.quadraticCurveTo(120, 196, 250, 232); ctx.quadraticCurveTo(380, 262, w, 226);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); }, "#79b877", 3);
  enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(0, 292);
    ctx.quadraticCurveTo(160, 262, 320, 290); ctx.quadraticCurveTo(420, 306, w, 288);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); }, E.leaf, 3);
  // pond and stepping-stone path
  enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(239, 308, 104, 30, 0, 0, 7); }, E.water, 3);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(176 + i * 26, 300 + (i % 3) * 8, 12, 3, 0, 0, 7); ctx.fill(); }
  for (let i = 0; i < 5; i++) circle(ctx, 239, 344 - i * 4, 0, E.stone, 0);
  // deterministic scatter: grass, blossom, vines -- same both twins
  const rnd = rngFrom(500 + gardenIdx);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * w, y = 250 + rnd() * 112;
    ctx.strokeStyle = E.leafDark; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y - 9); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 10); ctx.stroke();
  }
  for (let i = 0; i < 46; i++) {
    const x = rnd() * w, y = 258 + rnd() * 100;
    circle(ctx, x, y, 3.4, [E.ruby, E.amber, E.cream, E.violet][i % 4], 1);
  }
  ctx.strokeStyle = E.leafDark; ctx.lineWidth = 3;
  for (const sx of [10, w - 10]) {
    ctx.beginPath(); ctx.moveTo(sx, h);
    ctx.bezierCurveTo(sx + (sx < 20 ? 26 : -26), 240, sx, 150, sx + (sx < 20 ? 18 : -18), 40); ctx.stroke();
    for (let i = 0; i < 7; i++) circle(ctx, sx + (sx < 20 ? 12 : -12), 60 + i * 44, 8, i % 2 ? E.leaf : E.jade, 2);
  }
  leadingGrid(ctx, w, h);
}
function shadow(ctx, x, y, angle, rx = 26) {
  ctx.fillStyle = "rgba(11,61,56,0.30)";
  ctx.beginPath(); ctx.ellipse(x + shadowShift(angle), y, rx, 7, 0, 0, 7); ctx.fill();
}
function bird(ctx, x, y, body, belly, tilt, flip, extra) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); if (flip) ctx.scale(-1, 1);
  enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(-16, 8);
    ctx.quadraticCurveTo(-26, -14, -6, -16); ctx.quadraticCurveTo(16, -18, 18, 0);
    ctx.quadraticCurveTo(18, 14, 0, 15); ctx.quadraticCurveTo(-12, 15, -16, 8); ctx.closePath(); }, body, 3);
  circle(ctx, 12, -12, 10, body, 3);
  enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(2, 6, 11, 7, 0.4, 0, 7); }, belly, 2);
  ctx.fillStyle = E.amber; ctx.beginPath(); ctx.moveTo(21, -13); ctx.lineTo(31, -9); ctx.lineTo(21, -6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = E.brassDark; ctx.stroke();
  circle(ctx, 14, -14, 2.6, E.ink, 1);
  ctx.strokeStyle = E.brassDark; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(-28, 20); ctx.stroke();
  ctx.restore();
  if (extra) bird(ctx, x + 30, y + 16, body, belly, tilt, flip, false);
}
function lantern(ctx, x, y, angle, lie) {
  const dx = sway(angle, x);
  ctx.strokeStyle = E.brassDark; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y - 44); ctx.lineTo(x + dx, y - 14); ctx.stroke();
  shadow(ctx, x, y + 34, angle, 18);
  enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(x + dx - 15, y - 12);
    ctx.lineTo(x + dx + 15, y - 12); ctx.lineTo(x + dx + 11, y + 18);
    ctx.lineTo(x + dx - 11, y + 18); ctx.closePath(); }, swap(E.amber, lie), 3);
  circle(ctx, x + dx, y + 3, 7, "#fff3c4", 2);
  if (lie && lie.family === "count") circle(ctx, x + dx + 24, y + 10, 8, E.amber, 2);
}
function tree(ctx, x, y, lie, angle) {
  shadow(ctx, x, y + 58, angle, 34);
  ctx.fillStyle = "#7a4a21"; ctx.fillRect(x - 6, y + 18, 12, 42);
  ctx.strokeStyle = E.brassDark; ctx.lineWidth = 3; ctx.strokeRect(x - 6, y + 18, 12, 42);
  const n = lie && lie.family === "count" ? 4 : 5;
  const cols = [E.leaf, E.jade, E.leafDark, "#5aa860", E.leaf];
  for (let i = 0; i < n; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 24, y - 6 + Math.sin(a) * 20, 24, swap(cols[i], lie), 3);
  }
  circle(ctx, x, y - 10, 27, swap(E.leaf, lie), 3);
  for (let i = 0; i < 7; i++) circle(ctx, x - 26 + i * 9, y - 22 + (i % 3) * 16, 4, E.ruby, 1);
}
function flowerBed(ctx, x, y, lie) {
  enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(x, y + 12, 44, 16, 0, 0, 7); }, E.leafDark, 3);
  const n = lie && lie.family === "count" ? 8 : 6;
  for (let i = 0; i < n; i++) {
    const fx = x - 34 + i * (68 / Math.max(1, n - 1)), fy = y - 4 + (i % 2) * 10;
    ctx.strokeStyle = E.leafDark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fx, y + 12); ctx.lineTo(fx, fy + 6); ctx.stroke();
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5,
        swap([E.ruby, E.amber, E.violet][i % 3], lie), 1);
    }
    circle(ctx, fx, fy, 3.4, E.cream, 1);
  }
}
function signBoard(ctx, x, y, text, fill, size = 17) {
  enamelCell(ctx, () => { ctx.beginPath(); ctx.roundRect(x - 58, y - 17, 116, 34, 9); }, fill, 3);
  rivet(ctx, x - 48, y, 4); rivet(ctx, x + 48, y, 4);
  enamelText(ctx, text, x, y + 1, size, E.cream);
}

export function paintTwin(ctx, plate, side, angle, found, blinkAt = 0) {
  const w = 478, h = 372;
  ctx.clearRect(0, 0, w, h);
  backdrop(ctx, w, h, plate.gardenIdx);
  const lieOf = (id) => side === "right" ? plate.lies.find((l) => l.anchor.id === id) : null;
  const A = (id) => honestAngle(angle, lieOf(id));
  const L = lieOf;
  // sun disc with rotating rays (frozen lie keeps dawn rays)
  {
    const a = A("sun"), lie = L("sun");
    ctx.save(); ctx.translate(74, 62); ctx.rotate(rayRotation(a));
    ctx.strokeStyle = E.brass; ctx.lineWidth = 6; ctx.lineCap = "round";
    for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(t) * 30, Math.sin(t) * 30);
      ctx.lineTo(Math.cos(t) * 44, Math.sin(t) * 44); ctx.stroke(); }
    ctx.restore();
    circle(ctx, 74, 62, 27, swap(E.amber, lie), 4);
    enamelText(ctx, lie && lie.family === "letter" ? "NUS" : "SUN", 74, 63, 13, E.ink);
  }
  // moon tile, kite, banner, sign, bell
  circle(ctx, 316, 62, 21, swap(E.cobalt, L("moon")), 3);
  enamelText(ctx, L("moon")?.family === "letter" ? "NOOM" : "MOON", 316, 63, 10, E.cream);
  {
    const a = A("kite"), lie = L("kite"), dx = sway(a, 2);
    ctx.save(); ctx.translate(168 + dx, 66); ctx.rotate(a * 0.3);
    if (lie?.family === "letter") ctx.scale(-1, 1);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(20, 0);
      ctx.lineTo(0, 28); ctx.lineTo(-20, 0); ctx.closePath(); }, swap(E.ruby, lie), 3);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(20, 0); ctx.lineTo(0, 0); ctx.closePath(); }, E.cream, 2);
    ctx.restore();
    ctx.strokeStyle = E.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(168 + dx, 94); ctx.quadraticCurveTo(150, 130, 168, 158); ctx.stroke();
  }
  signBoard(ctx, 239, 44, L("sign")?.family === "letter" ? "AVAIRY" : "AVIARY", swap(E.teal, L("sign")), 19);
  {
    const lie = L("banner");
    enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(205, 78); ctx.lineTo(273, 78);
      ctx.lineTo(262, 108); ctx.lineTo(239, 98); ctx.lineTo(216, 108); ctx.closePath(); },
      swap(E.violet, lie), 3);
    enamelText(ctx, lie?.family === "letter" ? "GLUID" : "GUILD", 239, 90, 13, E.cream);
  }
  {
    const a = A("bell"), lie = L("bell"), dx = sway(a, 4);
    ctx.strokeStyle = E.brassDark; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(404, 18); ctx.lineTo(404 + dx, 40); ctx.stroke();
    enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(404 + dx - 18, 74);
      ctx.quadraticCurveTo(404 + dx - 16, 42, 404 + dx, 40);
      ctx.quadraticCurveTo(404 + dx + 16, 42, 404 + dx + 18, 74); ctx.closePath(); },
      swap(E.brass, lie), 3);
    circle(ctx, 404 + dx, 80, 6, E.brassDark, 2);
    if (lie?.family === "count") circle(ctx, 404 + dx + 26, 66, 9, E.brass, 2);
  }
  lantern(ctx, 52, 138, A("lanternL"), L("lanternL"));
  lantern(ctx, 426, 138, A("lanternR"), L("lanternR"));
  // perches + birds (honest birds tilt with the ring)
  ctx.strokeStyle = "#7a4a21"; ctx.lineWidth = 6; ctx.lineCap = "round";
  for (const [x1, x2, y] of [[84, 196, 146], [292, 404, 140], [196, 284, 154]]) {
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
  }
  bird(ctx, 128, 118, swap(E.cobalt, L("birdA")), E.amber, birdTilt(A("birdA"), 1),
    L("birdA")?.family === "letter", false);
  bird(ctx, 348, 112, swap(E.ruby, L("birdB")), E.cream, birdTilt(A("birdB"), 3),
    false, L("birdB")?.family === "count");
  bird(ctx, 238, 128, swap(E.jade, L("birdC")), E.cream, birdTilt(A("birdC"), 5),
    false, L("birdC")?.family === "count");
  // eggs, key, star, owl
  {
    const lie = L("eggs"), n = lie?.family === "count" ? 4 : 3;
    enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(104, 174, 26, 12, 0, 0, 7); }, "#7a4a21", 3);
    for (let i = 0; i < n; i++) circle(ctx, 90 + i * 13, 162, 8, swap(E.cream, lie), 2);
  }
  {
    const lie = L("key");
    ctx.save(); ctx.translate(376, 166); if (lie?.family === "letter") ctx.scale(-1, 1);
    circle(ctx, -12, 0, 11, swap(E.brass, lie), 3);
    ctx.strokeStyle = swap(E.brass, lie); ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(26, 0); ctx.stroke();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 11);
    ctx.moveTo(26, 0); ctx.lineTo(26, 13); ctx.stroke(); ctx.restore();
    if (lie?.family === "count") circle(ctx, 376, 190, 7, E.brass, 2);
  }
  {
    const a = A("star"), lie = L("star");
    ctx.save(); ctx.translate(239, 162); ctx.rotate(rayRotation(a) * 0.7);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const t = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 9 : 21; const px = Math.cos(t) * r, py = Math.sin(t) * r;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fillStyle = swap(E.brass, lie); ctx.fill();
    ctx.strokeStyle = E.brassDark; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    if (lie?.family === "count") circle(ctx, 268, 162, 7, E.brass, 2);
  }
  {
    const a = A("owl"), lie = L("owl");
    ctx.save(); ctx.translate(306, 182); ctx.rotate(birdTilt(a, 2));
    enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(0, 4, 20, 26, 0, 0, 7); }, swap(E.violet, lie), 3);
    circle(ctx, -8, -8, 8, E.cream, 2); circle(ctx, 8, -8, 8, E.cream, 2);
    circle(ctx, -8, -8, 3, E.ink, 1); circle(ctx, 8, -8, 3, E.ink, 1);
    enamelText(ctx, lie?.family === "letter" ? "21" : "12", 0, 14, 13, E.cream);
    ctx.restore();
  }
  // peacock fan
  {
    const lie = L("peacock"), n = lie?.family === "count" ? 7 : 5;
    for (let i = 0; i < n; i++) {
      const t = -Math.PI / 2 + (i - (n - 1) / 2) * 0.34;
      const fx = 176 + Math.cos(t) * 42, fy = 200 + Math.sin(t) * 42;
      ctx.strokeStyle = E.jade; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(176, 204); ctx.lineTo(fx, fy); ctx.stroke();
      circle(ctx, fx, fy, 10, swap(E.cobalt, lie), 2);
      circle(ctx, fx, fy, 4.5, E.amber, 1);
    }
    bird(ctx, 176, 196, swap(E.jade, lie), E.cobalt, 0, lie?.family === "letter", false);
  }
  tree(ctx, 96, 212, L("treeL"), angle);
  tree(ctx, 382, 212, L("treeR"), angle);
  // ladder + round window
  {
    const lie = L("ladder"), rungs = lie?.family === "count" ? 6 : 4;
    ctx.strokeStyle = "#7a4a21"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(24, 262); ctx.lineTo(24, 188);
    ctx.moveTo(48, 262); ctx.lineTo(48, 188); ctx.stroke();
    ctx.lineWidth = 4;
    for (let i = 0; i < rungs; i++) { const y = 252 - i * 13;
      ctx.beginPath(); ctx.moveTo(24, y); ctx.lineTo(48, y); ctx.stroke(); }
    if (lie?.family === "letter") enamelText(ctx, "KILN", 36, 178, 11, E.ink);
    else enamelText(ctx, "KILN", 36, 178, 11, E.ink);
  }
  {
    const lie = L("window");
    circle(ctx, 442, 224, 24, swap(E.water, lie), 4);
    ctx.strokeStyle = E.brassDark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(418, 224); ctx.lineTo(466, 224);
    ctx.moveTo(442, 200); ctx.lineTo(442, 248); ctx.stroke();
    if (lie?.family === "letter") enamelText(ctx, "W", 442, 212, 12, E.cream);
  }
  // fountain: honest jet bends with the ring, frozen jet does not
  {
    const a = A("fountain"), lie = L("fountain"), bend = jetBend(a);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(239, 262, 46, 15, 0, 0, 7); }, swap(E.stone, lie), 3);
    ctx.fillStyle = swap(E.stone, lie); ctx.fillRect(233, 224, 12, 34);
    ctx.strokeStyle = E.brassDark; ctx.strokeRect(233, 224, 12, 34);
    ctx.strokeStyle = swap(E.water, lie); ctx.lineWidth = 5; ctx.lineCap = "round";
    for (const s of [-1, 0, 1]) {
      ctx.beginPath(); ctx.moveTo(239, 224);
      ctx.quadraticCurveTo(239 + s * 22 + bend * 0.5, 196, 239 + s * 40 + bend, 258); ctx.stroke();
    }
    if (lie?.family === "count") circle(ctx, 239 + bend, 192, 8, E.water, 2);
    circle(ctx, 239, 220, 8, E.brass, 2);
  }
  flowerBed(ctx, 128, 282, L("flowersL"));
  flowerBed(ctx, 352, 282, L("flowersR"));
  // pond boat + duck
  {
    const a = A("boat"), lie = L("boat"), dx = sway(a, 1) * 0.7;
    ctx.save(); ctx.translate(196 + dx, 300); ctx.rotate(a * 0.06);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(28, 0);
      ctx.lineTo(18, 14); ctx.lineTo(-18, 14); ctx.closePath(); }, swap(E.ruby, lie), 3);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -30);
      ctx.lineTo(20, -2); ctx.closePath(); }, E.cream, 2);
    ctx.restore();
    if (lie?.family === "count") circle(ctx, 196 + dx + 34, 296, 7, E.ruby, 2);
  }
  bird(ctx, 286, 296, swap(E.cream, L("duck")), E.amber, 0, false, L("duck")?.family === "count");
  // hive, mushrooms
  {
    const lie = L("hive"), rows = lie?.family === "count" ? 5 : 4;
    for (let i = 0; i < rows; i++)
      enamelCell(ctx, () => { ctx.beginPath(); ctx.roundRect(62 - 24 + i * 3, 322 - i * 13, 48 - i * 6, 14, 7); },
        swap(i % 2 ? E.amber : E.brass, lie), 2);
    circle(ctx, 62, 312, 6, E.ink, 2);
  }
  {
    const lie = L("mushroom"), n = lie?.family === "count" ? 4 : 3;
    for (let i = 0; i < n; i++) {
      const x = 398 + i * 17, y = 330 - (i % 2) * 8;
      ctx.fillStyle = E.cream; ctx.fillRect(x - 4, y, 8, 14);
      enamelCell(ctx, () => { ctx.beginPath(); ctx.arc(x, y, 13, Math.PI, 0); ctx.closePath(); },
        swap(E.ruby, lie), 2);
      circle(ctx, x - 5, y - 6, 2.6, E.cream, 1); circle(ctx, x + 5, y - 8, 2.6, E.cream, 1);
    }
  }
  // cat, can, teapot, snail, gate
  {
    const lie = L("cat");
    shadow(ctx, 150, 344, angle, 28);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(150, 330, 27, 17, 0, 0, 7); }, swap(E.violet, lie), 3);
    circle(ctx, 174, 318, 15, swap(E.violet, lie), 3);
    for (const s of [-1, 1]) enamelCell(ctx, () => { ctx.beginPath();
      ctx.moveTo(174 + s * 12, 308); ctx.lineTo(174 + s * 15, 294); ctx.lineTo(174 + s * 4, 302);
      ctx.closePath(); }, swap(E.violet, lie), 2);
    circle(ctx, 169, 317, 2.6, E.cream, 1); circle(ctx, 180, 317, 2.6, E.cream, 1);
    enamelText(ctx, lie?.family === "letter" ? "TAK" : "KAT", 150, 331, 11, E.cream);
    if (lie?.family === "count") circle(ctx, 118, 318, 9, E.violet, 2);
  }
  {
    const lie = L("can");
    ctx.save(); ctx.translate(330, 322); if (lie?.family === "letter") ctx.scale(-1, 1);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.roundRect(-18, -12, 36, 30, 6); }, swap(E.jade, lie), 3);
    ctx.strokeStyle = swap(E.jade, lie); ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-16, 2); ctx.lineTo(-36, -12); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, 2, 12, -1.2, 1.2); ctx.stroke();
    enamelText(ctx, "H2O", 0, 4, 11, E.cream); ctx.restore();
    if (lie?.family === "count") circle(ctx, 330, 296, 7, E.jade, 2);
  }
  {
    const lie = L("teapot");
    enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(196, 342, 20, 14, 0, 0, 7); }, swap(E.cobalt, lie), 3);
    circle(ctx, 196, 326, 6, E.brass, 2);
    ctx.strokeStyle = swap(E.cobalt, lie); ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(178, 340); ctx.lineTo(162, 330); ctx.stroke();
    if (lie?.family === "count") circle(ctx, 228, 344, 8, E.cobalt, 2);
  }
  {
    const lie = L("snail");
    ctx.save(); ctx.translate(288, 342); if (lie?.family === "letter") ctx.scale(-1, 1);
    enamelCell(ctx, () => { ctx.beginPath(); ctx.ellipse(4, 6, 24, 9, 0, 0, 7); }, E.jade, 2);
    circle(ctx, -8, -4, 15, swap(E.amber, lie), 3);
    ctx.strokeStyle = E.brassDark; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-8, -4, 8, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 2); ctx.lineTo(30, -12); ctx.stroke();
    circle(ctx, 30, -13, 3.4, E.ink, 1); ctx.restore();
  }
  {
    const lie = L("gate");
    ctx.strokeStyle = E.brassDark; ctx.lineWidth = 5;
    for (let i = 0; i < (lie?.family === "count" ? 6 : 5); i++) {
      const x = 214 + i * 13;
      ctx.beginPath(); ctx.moveTo(x, 352); ctx.lineTo(x, 316); ctx.stroke();
      circle(ctx, x, 313, 4, E.brass, 1);
    }
    ctx.beginPath(); ctx.moveTo(208, 330); ctx.lineTo(272, 330); ctx.stroke();
    signBoard(ctx, 239, 330, lie?.family === "letter" ? "OPNE" : "OPEN", swap(E.ruby, lie), 14);
  }
  archFrame(ctx, w, h);
  // found rings: big numbered brass-red rings, legible shrunk
  plate.lies.forEach((lie, i) => {
    if (!found.has(i)) return;
    const { x, y } = lie.anchor;
    const r = Math.min(lie.anchor.r, 27);
    ctx.beginPath(); ctx.arc(x, y, r + 6, 0, 7);
    ctx.strokeStyle = "#d92638"; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r + 6, 0, 7);
    ctx.strokeStyle = E.cream; ctx.lineWidth = 2; ctx.stroke();
    circle(ctx, x + r + 4, y - r - 4, 15, "#d92638", 3);
    enamelText(ctx, String(i + 1), x + r + 4, y - r - 3, 17, "#ffffff");
  });
  if (blinkAt && Date.now() - blinkAt < 900) {
    for (const lie of plate.lies) {
      ctx.beginPath(); ctx.arc(lie.anchor.x, lie.anchor.y, lie.anchor.r + 10, 0, 7);
      ctx.strokeStyle = "rgba(232,163,61,0.9)"; ctx.lineWidth = 5; ctx.stroke();
    }
  }
}
