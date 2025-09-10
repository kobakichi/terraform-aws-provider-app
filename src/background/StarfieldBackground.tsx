import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

export default function StarfieldBackground() {
  const bg = '#0b1020';
  const starColor = '#cfd8ff';

  return (
    <div className="bg-canvas" aria-hidden>
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: false }} camera={{ position: [0, 0, 1], fov: 75 }}>
        <color attach="background" args={[bg]} />
        <ambientLight intensity={0.2} />
        <Stars
          radius={120}
          depth={60}
          count={4500}
          factor={4.5}
          saturation={0}
          fade
          speed={0.6}
        />
        <pointLight position={[10, 10, 10]} intensity={0.2} color={starColor} />
      </Canvas>
    </div>
  );
}
