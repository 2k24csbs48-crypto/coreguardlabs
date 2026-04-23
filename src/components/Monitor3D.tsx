import { Suspense, useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

function ScreenContent() {
  // Animated dashboard bars on the screen
  const barsRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (barsRef.current) {
      barsRef.current.children.forEach((c, i) => {
        const m = c as THREE.Mesh;
        const h = 0.15 + Math.abs(Math.sin(t * 1.2 + i * 0.7)) * 0.45;
        m.scale.y = h;
        m.position.y = -0.35 + h / 2;
      });
    }
    if (pulseRef.current) {
      const mat = pulseRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.6 + Math.sin(t * 2) * 0.3;
    }
  });

  const bars = useMemo(() => Array.from({ length: 7 }), []);

  return (
    <group position={[0, 0.05, 0.041]}>
      {/* Screen background */}
      <mesh>
        <planeGeometry args={[1.85, 1.05]} />
        <meshBasicMaterial color="#06122b" />
      </mesh>

      {/* Header bar */}
      <mesh position={[0, 0.42, 0.001]}>
        <planeGeometry args={[1.7, 0.08]} />
        <meshBasicMaterial color="#0b1e44" />
      </mesh>

      {/* Status dot (live) */}
      <mesh ref={pulseRef} position={[-0.78, 0.42, 0.002]}>
        <circleGeometry args={[0.025, 16]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.9} />
      </mesh>

      {/* Title */}
      <Text
        position={[-0.7, 0.42, 0.003]}
        fontSize={0.06}
        color="#93c5fd"
        anchorX="left"
        anchorY="middle"
      >
        CoreGuard // Lab Monitor
      </Text>

      {/* Stat cards */}
      {[0, 1, 2].map((i) => (
        <group key={i} position={[-0.62 + i * 0.62, 0.2, 0.001]}>
          <mesh>
            <planeGeometry args={[0.55, 0.22]} />
            <meshBasicMaterial color="#0d2150" />
          </mesh>
          <Text position={[0, 0.04, 0.001]} fontSize={0.07} color="#60a5fa" anchorX="center">
            {["24", "98%", "0"][i]}
          </Text>
          <Text position={[0, -0.06, 0.001]} fontSize={0.028} color="#7da3d6" anchorX="center">
            {["ACTIVE PCs", "UPTIME", "ALERTS"][i]}
          </Text>
        </group>
      ))}

      {/* Bar chart */}
      <group ref={barsRef} position={[0, -0.15, 0.001]}>
        {bars.map((_, i) => (
          <mesh key={i} position={[-0.65 + i * 0.22, 0, 0]}>
            <planeGeometry args={[0.13, 1]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#3b82f6" : "#60a5fa"} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function MonitorMesh({ hover }: { hover: { x: number; y: number; active: boolean } }) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    const tx = hover.active ? hover.y * 0.25 : 0;
    const tz = hover.active ? -hover.x * 0.2 : 0;
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.08;
    group.current.rotation.z += (tz - group.current.rotation.z) * 0.08;
  });

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {/* Monitor body */}
      <RoundedBox args={[2.1, 1.3, 0.08]} radius={0.06} smoothness={4} position={[0, 0.2, 0]}>
        <meshStandardMaterial color="#0a0f1f" metalness={0.85} roughness={0.25} />
      </RoundedBox>

      {/* Screen bezel inner */}
      <mesh position={[0, 0.2, 0.041]}>
        <planeGeometry args={[1.95, 1.15]} />
        <meshBasicMaterial color="#020617" />
      </mesh>

      {/* Live dashboard content */}
      <ScreenContent />

      {/* Neon edge glow (frame) */}
      <mesh position={[0, 0.2, 0.045]}>
        <ringGeometry args={[1.16, 1.21, 4]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.0} />
      </mesh>

      {/* Stand neck */}
      <mesh position={[0, -0.62, 0]}>
        <boxGeometry args={[0.16, 0.45, 0.12]} />
        <meshStandardMaterial color="#0a0f1f" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* Stand base */}
      <RoundedBox args={[0.95, 0.06, 0.45]} radius={0.03} smoothness={4} position={[0, -0.86, 0]}>
        <meshStandardMaterial color="#0a0f1f" metalness={0.9} roughness={0.3} />
      </RoundedBox>

      {/* Glow strip under base */}
      <mesh position={[0, -0.895, 0]}>
        <planeGeometry args={[0.85, 0.02]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.85} />
      </mesh>

      {/* Neon edge highlights along monitor sides */}
      {([
        { p: [-1.05, 0.2, 0.04], s: [0.012, 1.28, 0.02] },
        { p: [1.05, 0.2, 0.04], s: [0.012, 1.28, 0.02] },
        { p: [0, 0.84, 0.04], s: [2.08, 0.012, 0.02] },
        { p: [0, -0.44, 0.04], s: [2.08, 0.012, 0.02] },
      ] as { p: [number, number, number]; s: [number, number, number] }[]).map((e, i) => (
        <mesh key={i} position={e.p}>
          <boxGeometry args={e.s} />
          <meshBasicMaterial color="#3b82f6" />
        </mesh>
      ))}
    </group>
  );
}

const Shield3D = () => {
  const [hover, setHover] = useState({ x: 0, y: 0, active: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = ((e.clientY - r.top) / r.height) * 2 - 1;
    setHover({ x, y, active: true });
  };

  return (
    <div
      className="relative h-full w-full"
      onMouseMove={onMove}
      onMouseLeave={() => setHover({ x: 0, y: 0, active: false })}
    >
      {/* radial blue glow halo */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div
          className={`rounded-full bg-primary/40 blur-[140px] transition-all duration-700 ${
            hover.active ? "h-[80%] w-[80%] opacity-100" : "h-[65%] w-[65%] opacity-80"
          }`}
        />
      </div>
      {/* soft shadow beneath for depth */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -z-10 h-12 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/80 blur-2xl" />

      <Canvas
        camera={{ position: [0, 0.2, 4.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 4, 4]} intensity={1.6} color="#60a5fa" />
        <pointLight position={[-4, -2, 2]} intensity={0.9} color="#2563eb" />
        <pointLight position={[0, 0, 2]} intensity={0.6} color="#93c5fd" />
        <Suspense fallback={null}>
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
            <MonitorMesh hover={hover} />
          </Float>
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Shield3D;
