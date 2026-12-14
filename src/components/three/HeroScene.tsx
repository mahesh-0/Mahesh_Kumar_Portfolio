import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";
import { createScreenTexture } from "./screenTexture";

const ACCENT = "#d4ff4f";

/** Rounded-rectangle plane with 0..1 UVs, for the phone screen. */
function roundedPlane(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ShapeGeometry(s, 24);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - x) / w, (pos.getY(i) - y) / h);
  return geo;
}

/** Metal phone body with the live booking UI painted on its screen. */
function Phone() {
  const screen = useMemo(() => createScreenTexture(), []);
  const geo = useMemo(() => roundedPlane(2.08, 4.3, 0.24), []);
  useEffect(() => () => { screen.dispose(); geo.dispose(); }, [screen, geo]);

  return (
    <group>
      {/* Titanium frame */}
      <RoundedBox args={[2.3, 4.7, 0.26]} radius={0.3} smoothness={8}>
        <meshPhysicalMaterial
          color="#2a2a2e"
          metalness={1}
          roughness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.15}
          envMapIntensity={1.4}
        />
      </RoundedBox>
      {/* Glass front */}
      <RoundedBox args={[2.2, 4.6, 0.02]} radius={0.26} smoothness={8} position={[0, 0, 0.13]}>
        <meshPhysicalMaterial color="#050506" roughness={0.05} metalness={0} clearcoat={1} />
      </RoundedBox>
      {/* Side buttons */}
      <mesh position={[1.16, 0.9, 0]}>
        <boxGeometry args={[0.04, 0.55, 0.1]} />
        <meshStandardMaterial color="#3a3a3f" metalness={1} roughness={0.3} />
      </mesh>
      <mesh position={[-1.16, 1.1, 0]}>
        <boxGeometry args={[0.04, 0.35, 0.1]} />
        <meshStandardMaterial color="#3a3a3f" metalness={1} roughness={0.3} />
      </mesh>
      {/* Live screen */}
      <mesh geometry={geo} position={[0, 0, 0.142]}>
        <meshBasicMaterial map={screen.texture} toneMapped={false} />
      </mesh>
      {/* Glass reflections over the screen */}
      <mesh geometry={geo} position={[0, 0, 0.146]}>
        <meshPhysicalMaterial transparent opacity={0.1} roughness={0.04} metalness={0} clearcoat={1} color="#000" envMapIntensity={2} />
      </mesh>
    </group>
  );
}

/** Tilts the whole scene toward the pointer, eased. */
function Rig({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!ref.current || reduced) return;
    const { x, y } = state.pointer;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, -0.42 + x * 0.25, 3, delta);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, 0.12 - y * 0.12, 3, delta);
  });
  return (
    <group ref={ref} rotation={[0.12, -0.42, 0.06]}>
      {children}
    </group>
  );
}

export default function HeroScene() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speed = reduced ? 0 : 1.4;

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 12], fov: 32 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        {/* Studio lighting built from light panels: no HDR download needed */}
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={3} position={[0, 5, -6]} scale={[12, 2, 1]} />
          <Lightformer intensity={2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
          <Lightformer intensity={1.5} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
          <Lightformer intensity={4} color={ACCENT} position={[4, 4, -4]} form="ring" scale={3} />
        </Environment>
        <ambientLight intensity={0.25} />
        <directionalLight position={[3, 6, 5]} intensity={1.2} />

        <Rig reduced={reduced}>
          <Float speed={speed} rotationIntensity={0.25} floatIntensity={0.6}>
            <Phone />
          </Float>

          {/* Glossy accent orb */}
          <Float speed={speed * 0.8} floatIntensity={1.2} rotationIntensity={0}>
            <mesh position={[1.55, 1.45, -2.4]}>
              <sphereGeometry args={[1.35, 96, 96]} />
              <meshPhysicalMaterial
                color={ACCENT}
                roughness={0.12}
                metalness={0.05}
                clearcoat={1}
                clearcoatRoughness={0.05}
                sheen={0.4}
              />
            </mesh>
          </Float>

          {/* Chrome sphere */}
          <Float speed={speed * 1.2} floatIntensity={1.5}>
            <mesh position={[-1.9, -1.8, 0.8]}>
              <sphereGeometry args={[0.55, 64, 64]} />
              <meshPhysicalMaterial color="#e8e6e1" metalness={1} roughness={0.06} />
            </mesh>
          </Float>

          {/* Glass torus */}
          <Float speed={speed} floatIntensity={0.8} rotationIntensity={1}>
            <mesh position={[-1.7, 2.2, -1]} rotation={[0.8, 0.4, 0]}>
              <torusGeometry args={[0.45, 0.17, 48, 96]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={1}
                thickness={0.6}
                roughness={0.04}
                ior={1.45}
                clearcoat={1}
              />
            </mesh>
          </Float>
        </Rig>

        <ContactShadows position={[0, -3.1, 0]} opacity={0.55} scale={12} blur={2.6} far={5} />
      </Suspense>
    </Canvas>
  );
}
