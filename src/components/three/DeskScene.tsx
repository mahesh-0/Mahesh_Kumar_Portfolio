import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { roundedPlane, woodTexture } from "./geometry";
import { createScreenTexture } from "./screenTexture";
import { bookCoverTexture, laptopTexture, letterTexture, monitorTexture, posterTexture, stickyTexture } from "./textures";
import { stopById, type DeskId } from "./deskStops";

type Props = {
  focus: DeskId;
  hovered: DeskId | null;
  lampOn: boolean;
  onHover: (id: DeskId | null) => void;
  onSelect: (id: DeskId) => void;
};

const ACCENT = "#d4ff4f";

/* ───────── helpers ───────── */

/** Wraps a desk object: pointer events, a gentle lift on hover. */
function Hoverable({
  id,
  hovered,
  onHover,
  onSelect,
  lift = 0.05,
  children,
  ...group
}: {
  id: DeskId;
  hovered: DeskId | null;
  onHover: Props["onHover"];
  onSelect: Props["onSelect"];
  lift?: number;
  children: ReactNode;
} & Omit<React.ComponentProps<"group">, "id">) {
  const inner = useRef<THREE.Group>(null);
  const on = hovered === id;
  useFrame((_, dt) => {
    if (!inner.current) return;
    inner.current.position.y = THREE.MathUtils.damp(inner.current.position.y, on ? lift : 0, 8, dt);
  });
  return (
    <group
      {...group}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        onHover(id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(id);
      }}
    >
      <group ref={inner}>{children}</group>
    </group>
  );
}

/** Creates a texture/geometry once and disposes it on unmount. */
function useDisposable<T extends { dispose: () => void }>(make: () => T) {
  const [v] = useState(make);
  useEffect(() => () => v.dispose(), [v]);
  return v;
}

/** Only the pointer props a Hoverable needs. */
const hp = (p: Props) => ({ hovered: p.hovered, onHover: p.onHover, onSelect: p.onSelect });

/* ───────── room & desk ───────── */

function Room() {
  const wood = useDisposable(() => {
    const t = woodTexture();
    t.repeat.set(2, 1);
    return t;
  });
  return (
    <group>
      {/* Back wall */}
      <mesh position={[0, 2, -2.25]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color="#16161a" roughness={0.95} />
      </mesh>
      {/* Floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -1.55, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0e0e10" roughness={0.9} />
      </mesh>
      {/* Desk top */}
      <RoundedBox args={[6.4, 0.12, 2.9]} radius={0.04} smoothness={4} position={[0, -0.06, -0.35]} castShadow receiveShadow>
        <meshPhysicalMaterial map={wood} roughness={0.42} clearcoat={0.6} clearcoatRoughness={0.35} />
      </RoundedBox>
      {/* Legs */}
      {[[-2.95, -1.05], [2.95, -1.05], [-2.95, 0.95], [2.95, 0.95]].map(([x, z], i) => (
        <mesh key={i} position={[x, -0.82, z - 0.35 + 0.35]} castShadow>
          <boxGeometry args={[0.08, 1.45, 0.08]} />
          <meshStandardMaterial color="#1b1b1e" metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
      {/* Desk mat */}
      <RoundedBox args={[3.1, 0.012, 1.25]} radius={0.005} position={[0, 0.006, 0.25]} receiveShadow>
        <meshStandardMaterial color="#202024" roughness={0.95} />
      </RoundedBox>
    </group>
  );
}

/* ───────── objects ───────── */

function Monitor(p: Props) {
  const tex = useDisposable(monitorTexture);
  const geo = useDisposable(() => roundedPlane(2.46, 1.42, 0.03));
  const sticky1 = useDisposable(() => stickyTexture("Hire\nme!", "#f7e26b"));
  const sticky2 = useDisposable(() => stickyTexture("ship\nit", "#ff9fb5"));
  return (
    <Hoverable id="monitor" {...hp(p)} lift={0.03} position={[0, 0, -1]}>
      {/* Stand */}
      <RoundedBox args={[0.7, 0.03, 0.42]} radius={0.012} position={[0, 0.015, 0]} castShadow>
        <meshStandardMaterial color="#c9c7c2" metalness={1} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0.42, -0.1]} rotation-x={-0.12} castShadow>
        <boxGeometry args={[0.16, 0.85, 0.04]} />
        <meshStandardMaterial color="#c9c7c2" metalness={1} roughness={0.25} />
      </mesh>
      <group position={[0, 1.12, 0]} rotation-x={-0.04}>
        <RoundedBox args={[2.56, 1.52, 0.06]} radius={0.04} smoothness={4} castShadow>
          <meshPhysicalMaterial color="#121214" metalness={0.6} roughness={0.3} clearcoat={1} />
        </RoundedBox>
        <mesh geometry={geo} position={[0, 0, 0.031]}>
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        {/* Sticky notes on the bezel */}
        <mesh position={[1.3, -0.58, 0.035]} rotation-z={-0.12}>
          <planeGeometry args={[0.26, 0.26]} />
          <meshStandardMaterial map={sticky1} roughness={0.9} />
        </mesh>
        <mesh position={[-1.32, 0.6, 0.035]} rotation-z={0.1}>
          <planeGeometry args={[0.24, 0.24]} />
          <meshStandardMaterial map={sticky2} roughness={0.9} />
        </mesh>
      </group>
    </Hoverable>
  );
}

function Laptop(p: Props) {
  const tex = useDisposable(laptopTexture);
  const geo = useDisposable(() => roundedPlane(1.22, 0.76, 0.02));
  const open = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!open.current) return;
    const target = p.hovered === "laptop" || p.focus === "laptop" ? -1.92 : -1.82;
    open.current.rotation.x = THREE.MathUtils.damp(open.current.rotation.x, target, 5, dt);
  });
  return (
    <Hoverable id="laptop" {...hp(p)} position={[-1.85, 0, 0.1]} rotation-y={0.5}>
      <RoundedBox args={[1.32, 0.035, 0.9]} radius={0.015} position={[0, 0.0175, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#b9bcc2" metalness={1} roughness={0.32} />
      </RoundedBox>
      <mesh position={[0, 0.036, -0.06]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.14, 0.46]} />
        <meshStandardMaterial color="#1c1c1f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.036, 0.28]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.42, 0.24]} />
        <meshStandardMaterial color="#a9acb2" metalness={1} roughness={0.4} />
      </mesh>
      {/* Lid hinged at the back edge */}
      <group ref={open} position={[0, 0.035, -0.45]} rotation-x={-1.82}>
        <group rotation-x={Math.PI / 2}>
          <RoundedBox args={[1.32, 0.86, 0.022]} radius={0.012} position={[0, 0.43, 0]} castShadow>
            <meshPhysicalMaterial color="#b9bcc2" metalness={1} roughness={0.32} />
          </RoundedBox>
          <mesh geometry={geo} position={[0, 0.44, 0.0115]}>
            <meshBasicMaterial map={tex} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </Hoverable>
  );
}

function Phone(p: Props) {
  const screen = useDisposable(createScreenTexture);
  const geo = useDisposable(() => roundedPlane(0.39, 0.81, 0.05));
  return (
    <Hoverable id="phone" {...hp(p)} position={[1.3, 0, 0.25]} rotation-y={-0.35}>
      {/* Stand */}
      <mesh position={[0, 0.02, 0.06]} castShadow>
        <boxGeometry args={[0.34, 0.04, 0.3]} />
        <meshStandardMaterial color="#2a2a2e" metalness={0.9} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.2, -0.04]} rotation-x={-0.3} castShadow>
        <boxGeometry args={[0.3, 0.4, 0.03]} />
        <meshStandardMaterial color="#2a2a2e" metalness={0.9} roughness={0.35} />
      </mesh>
      <group position={[0, 0.47, 0.02]} rotation-x={-0.3}>
        <RoundedBox args={[0.43, 0.87, 0.04]} radius={0.06} smoothness={6} castShadow>
          <meshPhysicalMaterial color="#2a2a2e" metalness={1} roughness={0.25} clearcoat={1} />
        </RoundedBox>
        <mesh geometry={geo} position={[0, 0, 0.0205]}>
          <meshBasicMaterial map={screen.texture} toneMapped={false} />
        </mesh>
      </group>
    </Hoverable>
  );
}

function SkillsBook(p: Props) {
  const cover = useDisposable(bookCoverTexture);
  const hinge = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!hinge.current) return;
    const open = p.hovered === "book" || p.focus === "book";
    hinge.current.rotation.z = THREE.MathUtils.damp(hinge.current.rotation.z, open ? 0.75 : 0, 5, dt);
  });
  const W = 0.72, D = 0.98, T = 0.1;
  return (
    <Hoverable id="book" {...hp(p)} position={[2.25, 0, 0]} rotation-y={-0.25}>
      {/* Book underneath */}
      <RoundedBox args={[0.82, 0.12, 1.08]} radius={0.01} position={[0.02, 0.06, 0]} rotation-y={0.08} castShadow receiveShadow>
        <meshStandardMaterial color="#6b2a24" roughness={0.8} />
      </RoundedBox>
      <group position={[0, 0.12, 0]}>
        {/* Pages */}
        <mesh position={[0, T / 2, 0]} castShadow>
          <boxGeometry args={[W - 0.03, T - 0.02, D - 0.03]} />
          <meshStandardMaterial color="#efe9dc" roughness={0.9} />
        </mesh>
        {/* Back cover */}
        <mesh position={[0, 0.006, 0]} castShadow>
          <boxGeometry args={[W, 0.012, D]} />
          <meshStandardMaterial color="#1d3326" roughness={0.75} />
        </mesh>
        {/* Spine */}
        <mesh position={[-W / 2, T / 2, 0]} castShadow>
          <boxGeometry args={[0.014, T, D]} />
          <meshStandardMaterial color="#16281d" roughness={0.75} />
        </mesh>
        {/* Front cover, hinged at the spine */}
        <group ref={hinge} position={[-W / 2, T, 0]}>
          <mesh position={[W / 2, 0, 0]} castShadow>
            <boxGeometry args={[W, 0.012, D]} />
            <meshStandardMaterial color="#1d3326" roughness={0.75} />
          </mesh>
          <mesh position={[W / 2, 0.0065, 0]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[W, D]} />
            <meshStandardMaterial map={cover} roughness={0.7} metalness={0.05} />
          </mesh>
        </group>
      </group>
    </Hoverable>
  );
}

function Letter(p: Props) {
  const tex = useDisposable(letterTexture);
  return (
    <Hoverable id="letter" {...hp(p)} lift={0.08} position={[0.3, 0.012, 0.72]} rotation-y={0.12}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.012, 0.6]} />
        <meshStandardMaterial color="#efe9dc" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.0065, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.9, 0.6]} />
        <meshStandardMaterial map={tex} roughness={0.85} />
      </mesh>
    </Hoverable>
  );
}

function Poster(p: Props) {
  const tex = useDisposable(posterTexture);
  return (
    <Hoverable id="poster" {...hp(p)} lift={0.04} position={[-1.55, 1.95, -2.2]}>
      <mesh castShadow>
        <boxGeometry args={[0.92, 1.2, 0.05]} />
        <meshStandardMaterial color="#0f0f10" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[0.78, 1.04]} />
        <meshStandardMaterial map={tex} roughness={0.6} />
      </mesh>
    </Hoverable>
  );
}

function Lamp(p: Props) {
  const { lampOn } = p;
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(-1.2, 0, 0.2);
    return o;
  }, []);
  const metal = <meshStandardMaterial color="#1c1c1f" metalness={0.9} roughness={0.3} />;
  return (
    <Hoverable id="lamp" {...hp(p)} lift={0.02} position={[-2.6, 0, -0.95]}>
      <mesh position={[0, 0.025, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.25, 0.05, 48]} />
        {metal}
      </mesh>
      <mesh position={[0.1, 0.55, 0]} rotation-z={-0.2} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 1.05, 16]} />
        {metal}
      </mesh>
      <mesh position={[0.2, 1.06, 0]} castShadow>
        <sphereGeometry args={[0.045, 24, 24]} />
        {metal}
      </mesh>
      <mesh position={[0.48, 1.12, 0.12]} rotation={[0.25, 0, -1.25]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.62, 16]} />
        {metal}
      </mesh>
      {/* Shade + bulb */}
      <group position={[0.8, 1.15, 0.24]} rotation={[0.35, 0, -0.9]}>
        <mesh castShadow>
          <coneGeometry args={[0.2, 0.3, 48, 1, true]} />
          <meshStandardMaterial color="#1c1c1f" metalness={0.8} roughness={0.35} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.07, 0]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshStandardMaterial color="#fff3d6" emissive="#ffd9a0" emissiveIntensity={lampOn ? 6 : 0} toneMapped={false} />
        </mesh>
      </group>
      <primitive object={target} />
      <spotLight
        position={[0.85, 1.05, 0.3]}
        target={target}
        angle={0.75}
        penumbra={0.8}
        intensity={lampOn ? 14 : 0}
        distance={6}
        decay={1.6}
        color="#ffcf8a"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
    </Hoverable>
  );
}

/** Deterministic pseudo-random numbers, so the plant looks the same on every visit. */
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}
const rand = seeded(7);
const leaves = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2 + rand() * 0.4;
  return { a, tilt: 0.4 + rand() * 0.6, len: 0.35 + rand() * 0.25, y: 0.38 + rand() * 0.15 };
});

function Decor() {
  return (
    <group>
      {/* Plant */}
      <group position={[2.55, 0, -1.05]}>
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.2, 0.15, 0.36, 40]} />
          <meshStandardMaterial color="#c96f4a" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.355, 0]}>
          <cylinderGeometry args={[0.185, 0.185, 0.01, 40]} />
          <meshStandardMaterial color="#2b1d12" roughness={1} />
        </mesh>
        {leaves.map((l, i) => (
          <mesh
            key={i}
            position={[Math.cos(l.a) * 0.08, l.y + l.len / 2, Math.sin(l.a) * 0.08]}
            rotation={[Math.sin(l.a) * l.tilt, 0, -Math.cos(l.a) * l.tilt]}
            scale={[0.09, l.len, 0.025]}
            castShadow
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color={i % 2 ? "#2f6b3a" : "#3d8a4a"} roughness={0.6} />
          </mesh>
        ))}
      </group>
      {/* Mug */}
      <group position={[-0.85, 0, 0.75]}>
        <mesh position={[0, 0.17, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.12, 0.34, 40]} />
          <meshPhysicalMaterial color="#f2f0eb" roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.31, 0]}>
          <cylinderGeometry args={[0.115, 0.115, 0.01, 40]} />
          <meshStandardMaterial color="#3b2416" roughness={0.3} />
        </mesh>
        <mesh position={[0.15, 0.18, 0]} rotation-z={Math.PI / 2}>
          <torusGeometry args={[0.07, 0.018, 16, 32]} />
          <meshPhysicalMaterial color="#f2f0eb" roughness={0.2} clearcoat={1} />
        </mesh>
      </group>
      {/* Keyboard */}
      <group position={[0, 0.012, 0.18]}>
        <RoundedBox args={[1.5, 0.035, 0.5]} radius={0.012} position={[0, 0.017, 0]} castShadow>
          <meshStandardMaterial color="#d8d6d1" metalness={0.6} roughness={0.35} />
        </RoundedBox>
        <Keys />
      </group>
      {/* Mouse */}
      <mesh position={[0.98, 0.04, 0.28]} scale={[0.09, 0.04, 0.14]} castShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial color="#e9e7e2" roughness={0.3} clearcoat={1} />
      </mesh>
      {/* Accent sphere paperweight */}
      <mesh position={[1.75, 0.11, -0.75]} castShadow>
        <sphereGeometry args={[0.11, 48, 48]} />
        <meshPhysicalMaterial color={ACCENT} roughness={0.1} clearcoat={1} />
      </mesh>
    </group>
  );
}

function Keys() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const cols = 15, rows = 5;
  useEffect(() => {
    const m = new THREE.Matrix4();
    let i = 0;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        m.setPosition(-0.65 + c * 0.093, 0.04, -0.18 + r * 0.09);
        ref.current!.setMatrixAt(i++, m);
      }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, cols * rows]} castShadow>
      <boxGeometry args={[0.08, 0.02, 0.075]} />
      <meshStandardMaterial color="#f4f3ef" roughness={0.5} />
    </instancedMesh>
  );
}

/* ───────── camera ───────── */

function CameraRig({ focus }: { focus: DeskId }) {
  const v = useRef({ look: new THREE.Vector3(0, 1.5, -1), pos: new THREE.Vector3(), tgt: new THREE.Vector3() });

  useFrame((state, dt) => {
    const { camera, size, pointer } = state;
    const { look, pos, tgt } = v.current;
    const s = stopById[focus] ?? stopById.overview;
    pos.set(...s.cam);
    tgt.set(...s.target);
    if (focus === "overview") {
      // Pull back on narrow screens so the whole desk fits.
      if (size.width / size.height < 1) {
        pos.set(0, 3.4, 12.5);
        tgt.y -= 0.7;
      }
      pos.x += pointer.x * 0.45;
      pos.y += pointer.y * 0.25;
    }
    const k = focus === "overview" ? 2 : 2.6;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pos.x, k, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pos.y, k, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, pos.z, k, dt);
    look.lerp(tgt, 1 - Math.exp(-k * dt));
    camera.lookAt(look);
  });
  return null;
}

/* ───────── scene ───────── */

export default function DeskScene(props: Props) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 4.2, 11], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      onPointerMissed={() => props.onHover(null)}
      aria-label="Interactive 3D desk. Use the tour buttons or the page links to navigate."
    >
      <color attach="background" args={["#0b0b0c"]} />
      <fog attach="fog" args={["#0b0b0c", 9, 22]} />
      <Suspense fallback={null}>
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2} position={[-5, 4, 3]} rotation-y={Math.PI / 3} scale={[6, 4, 1]} />
          <Lightformer intensity={1.2} position={[5, 3, 2]} rotation-y={-Math.PI / 3} scale={[6, 2, 1]} />
          <Lightformer intensity={0.6} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
          <Lightformer intensity={2} color={ACCENT} position={[3, 2, -4]} form="ring" scale={2} />
        </Environment>
        <hemisphereLight args={["#c9d4ff", "#1a120c", props.lampOn ? 0.25 : 0.45]} />
        <directionalLight
          position={[-4, 6, 4]}
          intensity={props.lampOn ? 0.9 : 1.6}
          color="#dfe6ff"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={4}
          shadow-camera-bottom={-3}
          shadow-bias={-0.0003}
        />

        <Room />
        <Monitor {...props} />
        <Laptop {...props} />
        <Phone {...props} />
        <SkillsBook {...props} />
        <Letter {...props} />
        <Poster {...props} />
        <Lamp {...props} />
        <Decor />

        <ContactShadows position={[0, 0.002, -0.35]} scale={[6.4, 2.9]} opacity={0.45} blur={2.2} far={1.2} resolution={512} />
        <CameraRig focus={props.focus} />

        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.85} luminanceSmoothing={0.2} />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
