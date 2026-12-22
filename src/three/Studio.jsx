import { Environment, Lightformer } from '@react-three/drei';

// Soft product studio for the pouch: no direct lights, only large panels baked into the
// environment. Two tall strip lights draw long highlights down the satin film and make the
// gold foil flash as it turns; everything else is broad, warm and diffused.
export function PouchStudio() {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={1.25}>
      {/* Overhead softbox */}
      <Lightformer form="rect" intensity={2.2} color="#fffaf2" position={[0, 7, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
      {/* Big frontal window light, slightly left */}
      <Lightformer form="rect" intensity={1.6} color="#fff6ea" position={[-2.5, 1.5, 7]} rotation-y={Math.PI} scale={[9, 7, 1]} />
      {/* Tall strip lights left and right: the long satin highlights */}
      <Lightformer form="rect" intensity={5} color="#fff3e2" position={[-4.5, 0.5, 3.5]} rotation-y={-2.3} scale={[1.1, 11, 1]} />
      <Lightformer form="rect" intensity={3.2} color="#f3f1ec" position={[4.5, 0.5, 3]} rotation-y={2.3} scale={[0.9, 11, 1]} />
      {/* Warm side bounces and a back wall so edges never fall to black */}
      <Lightformer form="rect" intensity={1.0} color="#f1dfc6" position={[-7, 0.5, -1]} rotation-y={Math.PI / 2} scale={[10, 9, 1]} />
      <Lightformer form="rect" intensity={0.9} color="#eef0ea" position={[7, 0.5, -1]} rotation-y={-Math.PI / 2} scale={[10, 9, 1]} />
      <Lightformer form="rect" intensity={0.8} color="#fbf3e7" position={[0, 1, -7]} scale={[14, 9, 1]} />
      {/* Warm floor bounce */}
      <Lightformer form="rect" intensity={0.6} color="#e9d6bb" position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[14, 14, 1]} />
    </Environment>
  );
}
