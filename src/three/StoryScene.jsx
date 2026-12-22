import { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Preload, useProgress } from '@react-three/drei';
import PouchStory from './PouchStory';
import { POUCH_FONTS } from './pouchArt';
import { story } from './story';
import { PouchStudio } from './Studio';

const QUALITY = {
  desktop: { dpr: [1, 1.75] },
  tablet: { dpr: [1, 1.5] },
  mobile: { dpr: [1, 1.5] },
};

// Reports texture loading (drei's loading manager hook) to the HTML loader.
function LoadProgress({ onProgress }) {
  const { progress, active } = useProgress();
  useEffect(() => {
    onProgress?.(active ? progress : 100);
  }, [progress, active, onProgress]);
  return null;
}

// Mounts after everything in the same Suspense boundary. Waits for the label fonts (the
// pouch artwork is drawn with them), pre-compiles every shader, lets two frames render, then
// tells the page the scene is ready to reveal.
function SceneReady({ onReady }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    let alive = true;
    const fonts = document.fonts ? Promise.all(POUCH_FONTS.map((f) => document.fonts.load(f))) : Promise.resolve();
    fonts
      .catch(() => {})
      .then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
      .then(() => {
        if (!alive) return;
        gl.compile(scene, camera);
        requestAnimationFrame(() => alive && onReady?.());
      });
    return () => { alive = false; };
  }, [gl, scene, camera, onReady]);
  return null;
}

// Phones/tablets render on demand: a frame whenever the pouch's gap is on (or near) the screen
// or the pouch is still moving, and nothing at all while the reader is in copy-only sections.
// Saves battery on mid-range phones without changing what's on screen.
function DemandDriver() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let frame = requestAnimationFrame(function tick() {
      if (Math.abs(story.stage.ny) < 1.7 || story.settling) invalidate();
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [invalidate]);
  return null;
}

// The fixed 3D layer behind the page: the Simplynogh pouch, lit by a soft studio environment.
export default function StoryScene({ tier = 'desktop', reducedMotion = false, onProgress, onReady }) {
  const q = QUALITY[tier];
  return (
    <Canvas
      // Near/far hug the scene (camera stays 6–20 units out) for depth precision without clipping.
      camera={{ position: [0, 0, 9], fov: 35, near: 0.5, far: 60 }}
      dpr={q.dpr}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      // Resize instantly (rotation, window drags) so the aspect never lags behind the canvas.
      resize={{ scroll: false, debounce: 0 }}
      style={{ pointerEvents: 'none' }}
      frameloop={tier === 'desktop' ? 'always' : 'demand'}
    >
      {tier !== 'desktop' && <DemandDriver />}
      <PouchStudio />
      <LoadProgress onProgress={onProgress} />
      <Suspense fallback={null}>
        <PouchStory tier={tier} reducedMotion={reducedMotion} />
        <Preload all />
        <SceneReady onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
