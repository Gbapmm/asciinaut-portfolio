export const RAMP = " .'`^,:;Il!i~+_-?]}1)|tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

/** Original ringed planet + moon as ASCII. `t` drifts the cloud bands. */
// 132 cols: the tilted rings span ~122 cols, so anything narrower clips them at the sides
export function renderPlanet(t = 0, COLS = 132, ROWS = 50): string {
  const ar = 2.0; // character cells are ~2x taller than wide
  const R = ROWS * 0.3, tilt = -0.38, ct = Math.cos(tilt), st = Math.sin(tilt);
  let out = "";
  for (let r = 0; r < ROWS; r++) {
    for (let i = 0; i < COLS; i++) {
      const px = (i - COLS * 0.5) / ar, py = r - ROWS * 0.5;
      const qx = px * ct + py * st, qy = -px * st + py * ct;
      const d = Math.hypot(px, py) / R;
      const er = Math.hypot(qx, qy / 0.24) / R;
      const ring = er > 1.3 && er < 2.15 && !(er > 1.66 && er < 1.74);
      const front = ring && qy > 0;
      let lum = 0;
      if (d < 1 && !front) {
        const nz = Math.sqrt(1 - d * d);
        const light = Math.max(0, (-px / R) * 0.6 + nz * 0.6 - (py / R) * 0.25);
        const band = 0.55 + 0.45 * Math.sin((qy / R) * 14 + Math.sin((qx / R) * 3 + t) * 1.3);
        lum = light * band;
        if (Math.abs(qy / R) < 0.12 && qx > 0) lum *= 0.35; // ring shadow
      } else if (ring && (front || d >= 1)) {
        lum = (0.45 + 0.25 * Math.sin(er * 26)) * (qx < 0 ? 1 : 0.55);
      }
      const mR = ROWS * 0.06, mx = (i - COLS * 0.5 - ROWS * 0.69) / ar, my = r - ROWS * 0.16, md = Math.hypot(mx, my) / mR;
      if (md < 1) lum = Math.max(lum, Math.max(0, (-mx / mR) * 0.7 + Math.sqrt(1 - md * md) * 0.5));
      if (lum === 0 && (i * 73 + r * 151) % 211 === 0) { out += r % 2 ? "+" : "."; continue; }
      out += RAMP[Math.min(RAMP.length - 1, Math.round(lum * (RAMP.length - 1)))];
    }
    out += "\n";
  }
  return out;
}
