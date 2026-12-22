import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { easing } from 'maath';
import { cameraAt, clamp, layoutAt, poseAt, seg, ease, story } from './story';
import { placeCamera } from './cameraRig';
import { ART_H, ART_W, CRIMP, FIN_U, POUCH_FONTS, POUCH_L, POUCH_W, drawBack, drawFront } from './pouchArt';


const smoothstep = (x, lo, hi) => {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

// --- Geometry ------------------------------------------------------------------------------

// One face of a pillow pouch: a flat sheet puffed out in the middle, rounded toward the folded
// side edges and pinched flat into the crimp seals at both ends. Front and back are the same
// sheet mirrored; they meet exactly along the side edges. The back carries the raised fin seal.
function pouchFace(back, segX, segY) {
  const W = POUCH_W, L = POUCH_L, T = 0.15;
  const g = new THREE.PlaneGeometry(W, L, segX, segY);
  const pos = g.attributes.position;
  const finX = -W / 2 + FIN_U * W; // seen from behind, u runs right-to-left in world space
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const ax = Math.min(1, Math.abs((2 * x) / W));
    const e = L / 2 - Math.abs(y); // distance from the nearer end
    let z;
    if (e < CRIMP) {
      z = 0.004; // sealed strip
    } else {
      const fy = smoothstep(e, CRIMP, CRIMP + 0.62);
      const pinch = 1 + 2.4 * (1 - fy); // the corners gather harder than the middle
      const ex = Math.pow(Math.max(0, 1 - Math.pow(ax, 2.4)), 0.5 * pinch);
      z = T * ex * fy;
      // Soft creases where the film gathers toward the seals
      z += 0.01 * Math.sin(x * 12 + Math.sign(y) * e * 8) * ex * fy * (1 - fy) * 4;
      if (back) z += 0.012 * Math.max(0, 1 - Math.abs(x - finX) / 0.05) * Math.min(1, fy * 3);
    }
    pos.setZ(i, z);
  }
  g.computeVertexNormals();
  if (back) g.rotateY(Math.PI);
  return g;
}

// --- Textures ------------------------------------------------------------------------------

function useArtTexture(draw, map, scale, gl) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(ART_W * scale);
    canvas.height = Math.round(ART_H * scale);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    draw(ctx, map);
    const tex = new THREE.CanvasTexture(canvas);
    if (!map) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    return tex;
  }, [draw, map, scale, gl]);
  useEffect(() => {
    let alive = true;
    // Redraw once the label fonts are ready so nothing is drawn in a fallback face.
    Promise.all(POUCH_FONTS.map((f) => document.fonts.load(f)))
      .then(() => {
        if (!alive) return;
        const ctx = texture.image.getContext('2d');
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        draw(ctx, map);
        texture.needsUpdate = true;
      })
      .catch(() => {});
    return () => { alive = false; texture.dispose(); };
  }, [texture, draw, map, scale]);
  return texture;
}

function PouchMaterial({ map, rm }) {
  // Satin film with a light clearcoat; the roughness/metalness map turns the gold print into
  // polished foil and keeps the sticker matte. alphaTest cuts the zigzag ends.
  return (
    <meshPhysicalMaterial
      map={map}
      roughnessMap={rm}
      metalnessMap={rm}
      roughness={1}
      metalness={1}
      clearcoat={0.35}
      clearcoatRoughness={0.32}
      alphaTest={0.5}
    />
  );
}

function GroundShadow({ y }) {
  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(52,36,28,0.32)');
    grad.addColorStop(1, 'rgba(52,36,28,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.55, 1]}>
      <planeGeometry args={[2.8, 2.8]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

// Phones/tablets: a printed postmark behind the pouch (a paper-toned disc, a dashed ring and
// the brand around the edge), so the product sits on something instead of floating in a gap.
// It lives in the scene, not the page, because the page is layered above the canvas.
const MARK = 1024;
const MARK_TEXT = 'SIMPLYNOGH · PREMIUM ICE CREAM · BATCH NO. 001 · ';
function drawMark(ctx) {
  const c = MARK / 2;
  ctx.clearRect(0, 0, MARK, MARK);
  ctx.fillStyle = '#e5dac6';
  ctx.beginPath();
  ctx.arc(c, c, 430, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(31,42,29,0.3)';
  ctx.lineWidth = 3;
  ctx.setLineDash([16, 13]);
  ctx.beginPath();
  ctx.arc(c, c, 492, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(31,42,29,0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(c, c, 338, 0, Math.PI * 2);
  ctx.stroke();

  // Ring text, spaced to fill exactly one lap.
  ctx.font = '500 semi-expanded 36px Archivo';
  ctx.fillStyle = 'rgba(51,36,28,0.5)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = [...MARK_TEXT];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0);
  const r = 386;
  const gap = (Math.PI * 2 * r - total) / chars.length;
  let a = -Math.PI / 2;
  chars.forEach((ch, i) => {
    const half = (widths[i] + gap) / 2 / r;
    a += half;
    ctx.save();
    ctx.translate(c + Math.cos(a) * r, c + Math.sin(a) * r);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    a += half;
  });
}

function Postmark({ markRef }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = MARK;
    drawMark(canvas.getContext('2d'));
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
  useEffect(() => {
    let alive = true;
    document.fonts?.load(POUCH_FONTS[0]).then(() => {
      if (!alive) return;
      drawMark(texture.image.getContext('2d'));
      texture.needsUpdate = true;
    }).catch(() => {});
    return () => { alive = false; texture.dispose(); };
  }, [texture]);
  return (
    <mesh ref={markRef} position={[0, 0, -1.1]} renderOrder={-1}>
      <planeGeometry args={[3.5, 3.5]} />
      {/* Untoned, so the disc matches the page's paper colours exactly */}
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

export default function PouchStory({ tier, reducedMotion }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const gl = useThree((s) => s.gl);

  const detail = tier === 'mobile' ? { scale: 0.75, x: 48, y: 160 } : { scale: 1, x: 72, y: 240 };
  const frontMap = useArtTexture(drawFront, false, detail.scale, gl);
  const frontRm = useArtTexture(drawFront, true, detail.scale, gl);
  const backMap = useArtTexture(drawBack, false, detail.scale, gl);
  const backRm = useArtTexture(drawBack, true, detail.scale, gl);
  const frontGeo = useMemo(() => pouchFace(false, detail.x, detail.y), [detail.x, detail.y]);
  const backGeo = useMemo(() => pouchFace(true, detail.x, detail.y), [detail.x, detail.y]);
  useEffect(() => () => { frontGeo.dispose(); backGeo.dispose(); }, [frontGeo, backGeo]);

  const model = useRef();
  const lean = useRef();
  const spin = useRef();
  const shadow = useRef();
  const mark = useRef();
  const compact = tier !== 'desktop';
  const k = useRef({ s: 0, stage: -1, ny: -2, px: 0, py: 0, vel: 0, vis: 1, size: layoutAt(tier, 0).scale });
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    const d = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const cur = k.current;

    // Phones/tablets render on demand and pause while the pouch is off-screen; coming back
    // after a pause, jump to the current scroll instead of replaying the whole turn.
    if (rawDelta > 0.25) cur.s = story.s;

    // The story position follows the scroll through a critically damped spring, so the pouch
    // trails the scrollbar slightly and eases to rest instead of stopping dead.
    easing.damp(cur, 's', story.s, reducedMotion ? 0.12 : 0.4, d);
    const s = cur.s;
    const pose = poseAt(s);

    // Pointer parallax (desktop only): the pouch leans a little toward the cursor.
    const follow = tier === 'desktop' && !reducedMotion ? 1 : 0;
    easing.damp(cur, 'px', story.pointer.x * follow, 0.5, d);
    easing.damp(cur, 'py', story.pointer.y * follow, 0.5, d);

    // A slow float: bob, sway and a breath of rotation, so it reads as an object, not a decal.
    const still = reducedMotion ? 0 : 1;
    const bob = Math.sin(t * 1.05) * 0.07 * still;
    const sway = Math.sin(t * 0.6) * 0.06 * still;

    // Phones/tablets: an entrance once the scene is revealed (rise, settle and a half turn
    // into place), and a lean into fast scrolls, as if the pouch had a little weight.
    const now = performance.now();
    const intro = !compact || reducedMotion ? 1 : ease.outCubic(clamp((now - story.readyAt - 120) / 1700, 0, 1));
    const flick = now - story.scrolledAt < 110 ? story.vel : 0;
    easing.damp(cur, 'vel', compact && !reducedMotion ? flick : 0, 0.22, d);
    const drag = clamp(cur.vel * 0.07, -0.2, 0.2);

    // Phones/tablets: how present the pouch is in its gap (see placeCamera). It turns in as it grows.
    const vis = compact ? cur.vis : 1;
    const turnIn = reducedMotion ? 0 : (1 - intro) * 2.2 + (1 - vis) * 1.4;

    easing.damp(spin.current.rotation, 'y', pose.turn + sway + cur.px * 0.22 + drag * 0.6 - turnIn, 0.3, d);
    easing.damp(lean.current.rotation, 'z', pose.tilt + Math.sin(t * 0.8) * 0.02 * still, 0.3, d);
    easing.damp(lean.current.rotation, 'x', pose.pitch - cur.py * 0.12 - drag, 0.3, d);
    lean.current.position.y = bob - (1 - intro) * 0.9;
    if (shadow.current) {
      const sc = 1 - bob * 1.2; // the shadow tightens as the pouch dips
      shadow.current.scale.set(sc, 1, sc);
    }

    if (mark.current) {
      mark.current.rotation.z -= d * 0.06 * still;
      mark.current.scale.setScalar(0.7 + 0.3 * intro);
      mark.current.material.opacity = intro;
    }

    const L = layoutAt(tier, s);
    // Presence scales directly (not damped again): it is already smoothed and must track the gap.
    easing.damp(cur, 'size', L.scale * (0.84 + 0.16 * intro), 0.3, d);
    // Phones/tablets: it fades (the whole canvas, so no half-transparent pouch sorting issues)
    // and only shrinks a little, so it never passes through a tiny speck.
    const v = ease.inOut(vis);
    model.current.scale.setScalar(cur.size * (compact ? 0.8 + 0.2 * v : 1));
    model.current.visible = !compact || v > 0.01;
    state.gl.domElement.style.opacity = compact ? v.toFixed(3) : '';
    placeCamera({
      camera, size, tier, layout: L, cam: cameraAt(s), t, d, target, state: cur,
      targetY: 0,
      anchorBlend: tier === 'desktop' ? ease.inOut(seg(s, [2.75, 3.0])) : 0,
    });
    story.settling = intro < 1 || (compact && cur.stage !== story.stage.index) || Math.abs(cur.s - story.s) > 0.002 || Math.abs(cur.ny - story.stage.ny) > 0.01 || Math.abs(cur.vel) > 0.01;
  });

  return (
    <group ref={model}>
      {compact && <Postmark markRef={mark} />}
      <group ref={shadow}>
        <GroundShadow y={-POUCH_L / 2 - 0.42} />
      </group>
      <group ref={lean}>
        <group ref={spin}>
          <mesh geometry={frontGeo}>
            <PouchMaterial map={frontMap} rm={frontRm} />
          </mesh>
          <mesh geometry={backGeo}>
            <PouchMaterial map={backMap} rm={backRm} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
