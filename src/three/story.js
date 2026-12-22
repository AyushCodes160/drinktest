// Shared, mutable state between the DOM (which measures scroll) and the 3D scene (which
// reads it every frame). Kept outside React so scrolling never triggers re-renders.
//   s: story position — 0 hero, 1 "enough", 2 ingredients, 3 pre-order (fractional between)
export const story = {
  s: 0,
  pointer: { x: 0, y: 0 },
  // Phones/tablets: the open gap (data-stage) nearest the middle of the screen, and where its
  // center is vertically in canvas space (+1 top .. -1 bottom; beyond that is off-screen).
  stage: { index: -1, ny: -2 },
  // The same, for every gap in page order (so the pouch can finish leaving one gap while the
  // next one is already nearer the middle).
  stageNys: [],
  // Desktop: where the pre-order stage (the last data-stage, beside the reservation card) is,
  // vertically in canvas space. The pouch docks here for its final shot.
  anchor: { ny: 0 },
  // Scroll speed (px/ms, + = down) and when the page last scrolled; phones/tablets lean the
  // pouch into fast scrolls.
  vel: 0,
  scrolledAt: 0,
  // When the scene finished loading (performance.now()), for the phone/tablet entrance.
  readyAt: 0,
  // Set by the scene while the pouch is still easing toward where the scroll says it should be.
  settling: true,
};

// Plain math (no three.js import) so the page's scroll tracker stays out of the 3D bundle.
export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const smoothstep = (x, lo, hi) => {
  const t = clamp((x - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};

// Progress of s through [a, b], clamped to 0..1.
export const seg = (s, [a, b]) => clamp((s - a) / (b - a), 0, 1);

export const ease = {
  inOut: (x) => smoothstep(x, 0, 1),
  outCubic: (x) => 1 - Math.pow(1 - x, 3),
};

function interpolate(stops, s) {
  if (s <= stops[0].s) return stops[0];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (s <= b.s) {
      const t = ease.inOut((s - a.s) / (b.s - a.s));
      const out = {};
      for (const key of Object.keys(a)) out[key] = a[key] + (b[key] - a[key]) * t;
      return out;
    }
  }
  return stops[stops.length - 1];
}

// The pouch's pose by story position. turn: spin around its long axis (0 = front faces the
// viewer, π = back), tilt: lean of the long axis (radians, + leans the top left), pitch: tip
// toward/away from the camera. It shows the front in the hero, turns edge-on to show how slim
// it is, flips to its printed back for the ingredients and lands front-on beside the
// reservation card.
const POSE = [
  { s: 0, turn: 0.22, tilt: -0.2, pitch: 0.06 },
  { s: 0.25, turn: 0.3, tilt: -0.2, pitch: 0.06 },
  { s: 1.0, turn: -1.05, tilt: 0.12, pitch: -0.04 }, //   edge-on-ish: shows the slim profile
  { s: 1.35, turn: -1.2, tilt: 0.14, pitch: -0.04 },
  { s: 2.0, turn: -Math.PI + 0.18, tilt: 0.16, pitch: 0.05 }, // the back, for the ingredient list
  { s: 2.45, turn: -Math.PI + 0.1, tilt: 0.16, pitch: 0.05 },
  { s: 3.0, turn: -Math.PI * 2 + 0.2, tilt: -0.14, pitch: 0.04 }, // front again, beside the card
];
export const poseAt = (s) => interpolate(POSE, s);

// Camera orbit: polar angle from straight above, azimuth around, distance.
const CAMERA = [
  { s: 0, polar: 1.52, azimuth: 0.0, radius: 9.0, focus: 0 },
  { s: 1.0, polar: 1.45, azimuth: 0.12, radius: 9.4, focus: 0 },
  { s: 2.0, polar: 1.5, azimuth: -0.1, radius: 9.2, focus: 0 },
  { s: 3.0, polar: 1.52, azimuth: 0.0, radius: 9.6, focus: 0 },
];
export const cameraAt = (s) => interpolate(CAMERA, s);

// Where the pouch sits on screen, per device: nx/ny place it in normalized screen space
// (-1..1, via a lens shift) and scale sizes it. Phones and tablets never shift it sideways:
// it stays centered inside the page's open gaps, so it never sits behind copy.
const LAYOUTS = {
  desktop: [
    { s: 0, nx: 0.44, ny: -0.02, scale: 0.92 },
    { s: 0.3, nx: 0.44, ny: -0.02, scale: 0.92 },
    { s: 1.0, nx: 0.5, ny: -0.02, scale: 0.95 },
    { s: 1.4, nx: 0.5, ny: -0.02, scale: 0.95 },
    { s: 2.0, nx: -0.46, ny: -0.02, scale: 0.98 },
    { s: 2.5, nx: -0.46, ny: -0.02, scale: 0.98 },
    { s: 3.0, nx: 0.4, ny: -0.04, scale: 0.92 }, // beside the reservation card (vertical comes from the anchor)
  ],
  tablet: [
    { s: 0, nx: 0.0, ny: -0.6, scale: 0.64 },
    { s: 3.0, nx: 0.0, ny: -0.6, scale: 0.64 },
  ],
  mobile: [
    { s: 0, nx: 0.0, ny: -0.6, scale: 0.7 },
    { s: 3.0, nx: 0.0, ny: -0.6, scale: 0.7 },
  ],
};
export const layoutAt = (tier, s) => interpolate(LAYOUTS[tier], s);
