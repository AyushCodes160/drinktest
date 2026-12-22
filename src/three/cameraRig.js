import * as THREE from 'three';
import { story } from './story';

const { damp } = THREE.MathUtils;

// Flies the camera for one frame of the scroll story.
//  - orbits `targetY` (world units) using the story's camera stop `cam`
//  - phones/tablets: pulls back by screen shape and docks the product inside the nearest open
//    gap in the page (data-stage), with state.vis saying how present it is; desktop: places it
//    with the layout's lens shift
//  - `state` is a per-scene ref object ({ stage, ny, vis }) that keeps the docking smooth
//  - `anchorBlend` (0..1, desktop only) moves the product onto the pre-order stage so it lands
//    beside the checkout card and scrolls away with it, never over the footer
export function placeCamera({ camera, size, tier, layout, cam, targetY, d, state, target, anchorBlend = 0 }) {
  const aspect = size.width / size.height;
  const compact = tier !== 'desktop' || size.width < 768;
  const pullBack = compact ? 1.05 + Math.max(0, 1 - aspect) * 0.45 : 1;
  const radius = cam.radius * pullBack;

  target.set(0, targetY, 0);
  const sinP = Math.sin(cam.polar);
  camera.position.set(
    target.x + radius * sinP * Math.sin(cam.azimuth),
    target.y + radius * Math.cos(cam.polar),
    target.z + radius * sinP * Math.cos(cam.azimuth),
  );
  camera.lookAt(target);

  let nx;
  let ny;
  if (compact) {
    // Sit centred in an open gap and scroll with it, but never ride it off the edge of the
    // screen: the pouch shrinks away as its gap nears the top or bottom and grows back in the
    // next gap. When a new gap becomes the nearest, it first finishes leaving the old one, so
    // it never glides across the copy between them. state.vis (0..1) is that presence.
    const nys = story.stageNys;
    const want = story.stage.index;
    if (state.stage < 0 || nys[state.stage] === undefined) {
      state.stage = want;
      state.vis = 0;
    }
    const at = nys[state.stage] ?? -2;
    if (want !== state.stage) {
      state.vis = damp(state.vis, 0, 16, d);
      if (state.vis < 0.03 || Math.abs(at) > 1.1) {
        state.stage = want;
        state.vis = 0;
      }
    } else {
      // Fully there while the gap's centre is in the middle 90% of the screen, gone as it
      // reaches the edge (by then the gap itself is mostly off-screen).
      const edge = Math.min(1, Math.max(0, (Math.abs(at) - 0.45) / 0.55));
      state.vis = damp(state.vis, 1 - edge * edge * (3 - 2 * edge), 12, d);
    }
    state.ny = nys[state.stage] ?? -2;
    nx = 0;
    ny = state.ny;
  } else {
    const lean = 0.03 * (1 - anchorBlend);
    state.anchorNy = state.anchorNy === undefined ? story.anchor.ny : damp(state.anchorNy, story.anchor.ny, 16, d);
    nx = layout.nx + story.pointer.x * lean;
    ny = THREE.MathUtils.lerp(layout.ny, state.anchorNy, anchorBlend) + story.pointer.y * lean;
  }
  camera.setViewOffset(size.width, size.height, (-nx * size.width) / 2, (ny * size.height) / 2, size.width, size.height);
  camera.updateProjectionMatrix();
}
