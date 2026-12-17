// One material everywhere: cloisonne enamel cells divided by
// brass leading. Twins, medallions, suspect portraits, clue
// chips and buttons all share this palette and line weight,
// so the whole frame reads as a single fired panel.
export const ENAMEL = {
  ink: "#17352f", brass: "#c9962e", brassDark: "#8a5f14",
  cream: "#f7ead2", teal: "#14665a", tealDeep: "#0b3d38",
  skyTop: "#9fd8cf", skyMid: "#f2d492", skyLow: "#f7ead2",
  ruby: "#c73e5a", cobalt: "#315fa8", jade: "#2e7d6b",
  amber: "#e8a33d", violet: "#6b4fa1", leaf: "#3f8f4f",
  leafDark: "#256b3a", water: "#3d9db8", stone: "#d9c9a3",
};
export function brassLine(ctx, w = 3) {
  ctx.strokeStyle = ENAMEL.brassDark; ctx.lineWidth = w;
  ctx.lineJoin = "round"; ctx.lineCap = "round";
}
export function enamelCell(ctx, path, fill, w = 3) {
  path(); ctx.fillStyle = fill; ctx.fill(); brassLine(ctx, w); ctx.stroke();
  // kiln sheen: one pale diagonal gloss inside every cell
  ctx.save(); path(); ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.beginPath(); ctx.moveTo(-60, 90); ctx.lineTo(90, -60);
  ctx.lineTo(130, -60); ctx.lineTo(-20, 90); ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function circle(ctx, x, y, r, fill, w = 3) {
  enamelCell(ctx, () => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); }, fill, w);
}
export function rivet(ctx, x, y, r = 4) {
  circle(ctx, x, y, r, ENAMEL.brass, 2);
  ctx.fillStyle = ENAMEL.cream; ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.32, 0, 7); ctx.fill();
}
export function leadingGrid(ctx, w, h) {
  ctx.strokeStyle = "rgba(138,95,20,0.35)"; ctx.lineWidth = 2;
  for (let x = 40; x < w; x += 56) {
    ctx.beginPath(); ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + 14, h / 2, x, h); ctx.stroke();
  }
  for (let y = 44; y < h; y += 54) {
    ctx.beginPath(); ctx.moveTo(0, y);
    ctx.quadraticCurveTo(w / 2, y + 16, w, y); ctx.stroke();
  }
  for (const [x, y] of [[18, 18], [w - 18, 18], [18, h - 18], [w - 18, h - 18]]) rivet(ctx, x, y, 5);
}
export function archFrame(ctx, w, h) {
  ctx.beginPath();
  ctx.moveTo(6, h - 6); ctx.lineTo(6, 64);
  ctx.quadraticCurveTo(6, 6, w / 2, 6);
  ctx.quadraticCurveTo(w - 6, 6, w - 6, 64);
  ctx.lineTo(w - 6, h - 6); ctx.closePath();
  ctx.strokeStyle = ENAMEL.brass; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = ENAMEL.brassDark; ctx.lineWidth = 2; ctx.stroke();
}
export function enamelText(ctx, text, x, y, size, fill = ENAMEL.ink, align = "center") {
  ctx.font = `900 ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillStyle = fill; ctx.fillText(text, x, y);
}
