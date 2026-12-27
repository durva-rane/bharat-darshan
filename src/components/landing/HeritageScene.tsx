import { Environment, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";

// Scene colours live here: three.js materials cannot read the CSS design tokens.
const COLOR = {
  marble: "#f6ecdc",
  sandstone: "#a44a31",
  gold: "#e6ad3c",
  arch: "#2b2050",
  water: "#1a1740",
  horizon: "#f2a35c",
  sun: "#ffc978",
  petal: "#ff8c1a",
} as const;

// Feel constants.
const SWAY_ANGLE = 0.32;
const SWAY_SPEED = 0.16;
const POINTER_TURN = 0.28;
const POINTER_LIFT = 0.5;
const SCROLL_LIFT = 2.4;
const CAMERA_HEIGHT = 2.7;
const PETAL_COUNT = 110;

const DOME_PROFILE: ReadonlyArray<readonly [number, number]> = [
  [1.0, 0],
  [1.14, 0.18],
  [1.22, 0.45],
  [1.18, 0.78],
  [1.02, 1.08],
  [0.78, 1.34],
  [0.48, 1.56],
  [0.22, 1.74],
  [0.07, 1.88],
  [0.0, 1.96],
];

type Pointer = { x: number; y: number };

function makeMarbleTexture(): THREE.CanvasTexture | null {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1600; i++) {
    const shade = 200 + Math.floor(Math.random() * 40);
    ctx.fillStyle = `rgba(${shade},${shade - 8},${shade - 22},${0.05 + Math.random() * 0.08})`;
    ctx.fillRect(
      Math.random() * size,
      Math.random() * size,
      1 + Math.random() * 3,
      1 + Math.random() * 3,
    );
  }
  ctx.lineWidth = 1;
  for (let i = 0; i < 16; i++) {
    ctx.strokeStyle = `rgba(150,128,110,${0.08 + Math.random() * 0.14})`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * size, 0);
    ctx.bezierCurveTo(
      Math.random() * size,
      size * 0.33,
      Math.random() * size,
      size * 0.66,
      Math.random() * size,
      size,
    );
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** A pointed arch one unit wide and one unit tall, standing on y = 0. */
function makeArchGeometry(): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.5, 0);
  shape.lineTo(-0.5, 0.58);
  shape.quadraticCurveTo(-0.48, 0.9, 0, 1);
  shape.quadraticCurveTo(0.48, 0.9, 0.5, 0.58);
  shape.lineTo(0.5, 0);
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 16);
}

function Minaret({ x, z, dome }: { x: number; z: number; dome: THREE.LatheGeometry }) {
  return (
    <group position={[x, 0.4, z]}>
      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.19, 0.27, 3.8, 20]} />
        <meshStandardMaterial color={COLOR.marble} roughness={0.45} />
      </mesh>
      {[1.3, 2.6, 3.8].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.34, 0.26, 0.1, 20]} />
          <meshStandardMaterial color={COLOR.marble} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 4.05, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.4, 8]} />
        <meshStandardMaterial color={COLOR.arch} roughness={0.7} />
      </mesh>
      <mesh geometry={dome} position={[0, 4.25, 0]} scale={0.26}>
        <meshStandardMaterial color={COLOR.marble} roughness={0.4} />
      </mesh>
      <mesh position={[0, 4.86, 0]}>
        <cylinderGeometry args={[0.012, 0.02, 0.24, 6]} />
        <meshStandardMaterial color={COLOR.gold} metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Monument({
  pointer,
  reducedMotion,
}: {
  pointer: RefObject<Pointer>;
  reducedMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const time = useRef(0);
  const marbleMap = useMemo(makeMarbleTexture, []);
  const dome = useMemo(() => {
    const curve = new THREE.SplineCurve(DOME_PROFILE.map(([r, y]) => new THREE.Vector2(r, y)));
    return new THREE.LatheGeometry(curve.getPoints(40), 56);
  }, []);
  const arch = useMemo(makeArchGeometry, []);

  useEffect(
    () => () => {
      marbleMap?.dispose();
      dome.dispose();
      arch.dispose();
    },
    [marbleMap, dome, arch],
  );

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    time.current += dt;
    const sway = reducedMotion ? 0 : Math.sin(time.current * SWAY_SPEED) * SWAY_ANGLE;
    const target = 0.5 + sway + pointer.current.x * POINTER_TURN;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target, 3, dt);
  });

  const marble = (
    <meshStandardMaterial color={COLOR.marble} map={marbleMap} roughness={0.38} metalness={0.02} />
  );

  return (
    <group ref={group} rotation={[0, 0.5, 0]}>
      {/* Red sandstone terrace */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[8, 0.4, 8]} />
        <meshStandardMaterial color={COLOR.sandstone} roughness={0.85} />
      </mesh>
      {/* Marble plinth */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[5.6, 0.5, 5.6]} />
        {marble}
      </mesh>
      {/* Main hall */}
      <mesh position={[0, 2.0, 0]}>
        <boxGeometry args={[3.2, 2.2, 3.2]} />
        {marble}
      </mesh>
      <mesh position={[0, 3.14, 0]}>
        <boxGeometry args={[3.36, 0.1, 3.36]} />
        {marble}
      </mesh>
      {/* Arched portals on all four faces */}
      {[0, 1, 2, 3].map((face) => (
        <group key={face} rotation={[0, (face * Math.PI) / 2, 0]}>
          <mesh geometry={arch} position={[0, 0.92, 1.606]} scale={[1.15, 1.95, 1]}>
            <meshStandardMaterial color={COLOR.arch} roughness={0.8} />
          </mesh>
          {[-1.12, 1.12].map((x) =>
            [1.0, 2.02].map((y) => (
              <mesh
                key={`${x}-${y}`}
                geometry={arch}
                position={[x, y, 1.606]}
                scale={[0.5, 0.82, 1]}
              >
                <meshStandardMaterial color={COLOR.arch} roughness={0.8} />
              </mesh>
            )),
          )}
        </group>
      ))}
      {/* Drum and great dome */}
      <mesh position={[0, 3.44, 0]}>
        <cylinderGeometry args={[1.04, 1.08, 0.5, 40]} />
        {marble}
      </mesh>
      <mesh geometry={dome} position={[0, 3.69, 0]}>
        {marble}
      </mesh>
      <mesh position={[0, 5.95, 0]}>
        <cylinderGeometry args={[0.02, 0.05, 0.7, 8]} />
        <meshStandardMaterial color={COLOR.gold} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[0, 5.78, 0]}>
        <sphereGeometry args={[0.1, 16, 12]} />
        <meshStandardMaterial color={COLOR.gold} metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Corner pavilions */}
      {[
        [-1.15, -1.15],
        [1.15, -1.15],
        [-1.15, 1.15],
        [1.15, 1.15],
      ].map(([x, z]) => (
        <group key={`${x}-${z}`} position={[x ?? 0, 3.19, z ?? 0]}>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.44, 8]} />
            <meshStandardMaterial color={COLOR.arch} roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.47, 0]}>
            <cylinderGeometry args={[0.4, 0.36, 0.07, 8]} />
            {marble}
          </mesh>
          <mesh geometry={dome} position={[0, 0.5, 0]} scale={0.34}>
            {marble}
          </mesh>
        </group>
      ))}
      <Minaret x={-3.4} z={-3.4} dome={dome} />
      <Minaret x={3.4} z={-3.4} dome={dome} />
      <Minaret x={-3.4} z={3.4} dome={dome} />
      <Minaret x={3.4} z={3.4} dome={dome} />
    </group>
  );
}

/** Marigold petals drifting upward on the evening air. */
function Petals({ reducedMotion }: { reducedMotion: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: PETAL_COUNT }, () => ({
        x: (Math.random() - 0.5) * 20,
        y: Math.random() * 8,
        z: (Math.random() - 0.5) * 12 + 1,
        speed: 0.12 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2,
        size: 0.5 + Math.random() * 0.9,
      })),
    [],
  );
  const time = useRef(0);

  useFrame((_, delta) => {
    const instanced = mesh.current;
    if (!instanced) return;
    if (!reducedMotion) time.current += Math.min(delta, 0.05);
    const t = time.current;
    seeds.forEach((seed, i) => {
      const y = (seed.y + t * seed.speed) % 8;
      dummy.position.set(seed.x + Math.sin(t * 0.4 + seed.phase) * 0.5, y + 0.2, seed.z);
      dummy.rotation.set(t * seed.speed * 2 + seed.phase, seed.phase, t * 0.6 + seed.phase);
      dummy.scale.set(seed.size, seed.size * 0.35, seed.size);
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);
    });
    instanced.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PETAL_COUNT]} frustumCulled={false}>
      <sphereGeometry args={[0.06, 8, 6]} />
      <meshBasicMaterial color={COLOR.petal} toneMapped={false} />
    </instancedMesh>
  );
}

function Rig({ pointer, reducedMotion }: { pointer: RefObject<Pointer>; reducedMotion: boolean }) {
  const viewport = useThree((state) => state.viewport);
  const widthPx = useThree((state) => state.size.width);
  const wide = widthPx >= 768;
  // Wide screens: monument sits right of the headline. Narrow screens: centred and smaller.
  const scale = wide
    ? THREE.MathUtils.clamp(viewport.width / 21, 0.3, 0.8)
    : THREE.MathUtils.clamp(viewport.width / 10, 0.3, 0.8);
  const x = wide ? viewport.width * 0.22 : 0;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    const targetY = CAMERA_HEIGHT + scroll * SCROLL_LIFT + pointer.current.y * POINTER_LIFT;
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 4, dt);
    state.camera.lookAt(0, CAMERA_HEIGHT, 0);
  });

  return (
    <>
      <group position={[x, 0, 0]} scale={scale}>
        <Monument pointer={pointer} reducedMotion={reducedMotion} />
        {/* Setting sun behind the dome */}
        <mesh position={[-1.2, 4.2, -40]}>
          <circleGeometry args={[8, 64]} />
          <meshBasicMaterial color={COLOR.sun} fog={false} toneMapped={false} />
        </mesh>
      </group>
    </>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

export default function HeritageScene() {
  const [ready, setReady] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-[38%] bottom-0 transition-opacity duration-1000 md:top-0"
      style={{ opacity: ready ? 1 : 0 }}
      {...(ready ? { "data-scene-ready": "" } : {})}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, CAMERA_HEIGHT, 15], fov: 32, near: 0.1, far: 220 }}
        onCreated={() => setReady(true)}
      >
        <fog attach="fog" args={[COLOR.horizon, 16, 75]} />
        <hemisphereLight args={["#ffdcb8", "#3b2c6b", 1.2]} />
        <directionalLight position={[-7, 5, -9]} intensity={2.4} color="#ffb070" />
        <directionalLight position={[6, 7, 9]} intensity={1.3} color="#ffe9d2" />
        <Environment resolution={128}>
          <Lightformer intensity={2} color="#ffd2a0" position={[0, 5, -6]} scale={[12, 6, 1]} />
          <Lightformer
            intensity={1}
            color="#8f7fd6"
            position={[-6, 2, 2]}
            rotation-y={Math.PI / 2}
            scale={[18, 2, 1]}
          />
          <Lightformer
            intensity={1.2}
            color="#ffe6cc"
            position={[6, 3, 4]}
            rotation-y={-Math.PI / 2}
            scale={[10, 4, 1]}
          />
        </Environment>
        <Rig pointer={pointer} reducedMotion={reducedMotion} />
        <Petals reducedMotion={reducedMotion} />
        {/* Still water that mirrors the monument */}
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[400, 400]} />
          <MeshReflectorMaterial
            color={COLOR.water}
            resolution={512}
            blur={[300, 60]}
            mixBlur={0.9}
            mixStrength={6}
            mirror={0.7}
            roughness={0.8}
            metalness={0.4}
            depthScale={0}
          />
        </mesh>
      </Canvas>
    </div>
  );
}
