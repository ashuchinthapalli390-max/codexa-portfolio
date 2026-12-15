"use client";

/**
 * Original mechanical spider (red armour + chrome joints, CA emblem on its back)
 * hanging on a silk thread at the start of the CodexaScene camera flight.
 * Drops in on load, sways, turns toward the cursor, climbs as the hero scrolls away.
 * Lives inside the existing <Canvas> — no canvas of its own.
 */

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { scrollStore } from "@/lib/scroll-store";

const TILT = Math.PI / 2 - 0.38; // head down, back towards the camera
const SPINNERET = new THREE.Vector3(0, 0.18, -2.31); // abdomen tip in model space
const LEG_YAW = [0.98, 0.36, -0.26, -0.88];
const LEG_ROOT_Z = [0.78, 0.52, 0.26, 0.02];
const LEG_LEN: [number, number, number][] = [
  [1.15, 1.5, 1.0],
  [1.0, 1.32, 0.9],
  [0.98, 1.28, 0.88],
  [1.12, 1.48, 1.0],
];

const hdr = (r: number, g: number, b: number) => new THREE.Color(r, g, b);

function useMaterials() {
  const { gl } = useThree();
  const mats = useMemo(
    () => ({
      shell: new THREE.MeshPhysicalMaterial({ color: "#120507", metalness: 1, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 }),
      armour: new THREE.MeshPhysicalMaterial({
        color: "#b30718",
        metalness: 0.78,
        roughness: 0.26,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        emissive: new THREE.Color("#2a0005"),
        emissiveIntensity: 0.5,
      }),
      chrome: new THREE.MeshPhysicalMaterial({ color: "#d4d8df", metalness: 1, roughness: 0.16, clearcoat: 1 }),
      glow: new THREE.MeshBasicMaterial({ color: hdr(4.2, 0.22, 0.35), toneMapped: false }),
      eye: new THREE.MeshBasicMaterial({ color: hdr(7, 0.35, 0.45), toneMapped: false }),
      silk: new THREE.MeshBasicMaterial({ color: hdr(2.2, 2.0, 2.1), toneMapped: false, transparent: true, opacity: 0.8 }),
    }),
    []
  );

  // studio reflections only on the spider, so the rest of the scene keeps its look
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    [mats.shell, mats.armour, mats.chrome].forEach((m) => {
      m.envMap = env;
      m.envMapIntensity = 1.3;
      m.needsUpdate = true;
    });
    return () => {
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, mats]);

  return mats;
}

type Mats = ReturnType<typeof useMaterials>;

function Segment({ length, r0, r1, mat }: { length: number; r0: number; r1: number; mat: THREE.Material }) {
  return (
    <mesh position={[length / 2, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={mat}>
      <cylinderGeometry args={[r1, r0, length, 14, 1]} />
    </mesh>
  );
}

function Leg({ side, index, mats, energy, still }: { side: 1 | -1; index: number; mats: Mats; energy: React.MutableRefObject<number>; still: boolean }) {
  const s1 = useRef<THREE.Group>(null);
  const s2 = useRef<THREE.Group>(null);
  const s3 = useRef<THREE.Group>(null);
  const [L1, L2, L3] = LEG_LEN[index];
  const a = LEG_YAW[index];
  const yaw = side === 1 ? -a : Math.PI + a;
  const gait = (index % 2 === 0 ? 0 : Math.PI) + (side === 1 ? 0 : Math.PI);

  useFrame(({ clock }) => {
    if (!s1.current || !s2.current || !s3.current) return;
    const e = energy.current;
    const amp = still ? 0 : 0.07 + e * 0.22;
    const w = clock.elapsedTime * (1.6 + e * 5) + gait;
    s1.current.rotation.z = 0.62 + Math.sin(w) * amp;
    s1.current.rotation.y = Math.cos(w) * amp * 0.6 * side;
    s2.current.rotation.z = -1.55 + Math.sin(w + 0.7) * amp * 1.1;
    s3.current.rotation.z = -0.62 + Math.sin(w + 1.4) * amp * 0.8;
  });

  return (
    <group position={[side * 0.44, 0.04, LEG_ROOT_Z[index]]} rotation={[0, yaw, 0]}>
      <mesh material={mats.chrome}>
        <sphereGeometry args={[0.115, 20, 16]} />
      </mesh>
      <group ref={s1}>
        <Segment length={L1} r0={0.085} r1={0.07} mat={mats.armour} />
        <mesh position={[L1 * 0.5, 0.072, 0]} material={mats.glow}>
          <boxGeometry args={[L1 * 0.62, 0.012, 0.018]} />
        </mesh>
        <group ref={s2} position={[L1, 0, 0]}>
          <mesh material={mats.chrome}>
            <sphereGeometry args={[0.085, 18, 14]} />
          </mesh>
          <Segment length={L2} r0={0.066} r1={0.046} mat={mats.shell} />
          <mesh position={[L2 * 0.25, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={mats.armour}>
            <cylinderGeometry args={[0.072, 0.078, L2 * 0.32, 14]} />
          </mesh>
          <group ref={s3} position={[L2, 0, 0]}>
            <mesh material={mats.chrome}>
              <sphereGeometry args={[0.058, 16, 12]} />
            </mesh>
            <Segment length={L3} r0={0.045} r1={0.012} mat={mats.chrome} />
            <mesh position={[L3, 0, 0]} material={mats.glow}>
              <sphereGeometry args={[0.022, 10, 8]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

function LogoEmblem() {
  const tex = useLoader(THREE.TextureLoader, "/assets/images/logo-mark.png");
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  }, [tex]);
  return (
    <mesh position={[0, 0.76, -0.05]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.95, 0.95]} />
      <meshBasicMaterial map={tex} color={hdr(1.5, 1.5, 1.5)} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function SpiderBody({ mats, energy, still }: { mats: Mats; energy: React.MutableRefObject<number>; still: boolean }) {
  const eyes = useRef<THREE.Group>(null);
  const abdomen = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (eyes.current) eyes.current.scale.y = t % 4.6 < 0.12 ? 0.15 : 1; // blink
    if (abdomen.current && !still) {
      const b = 1 + Math.sin(t * 2.1) * 0.012; // breathing
      abdomen.current.scale.set(b, b, 1 + Math.sin(t * 2.1) * 0.02);
    }
  });

  const A = 0.84, B = 0.72, C = 1.1;
  const rings = [0.42, -0.05, -0.52].map((z) => {
    const k = Math.sqrt(Math.max(0, 1 - (z / C) ** 2)) * 1.012;
    return { z, sx: A * k, sy: B * k };
  });

  return (
    <group>
      <mesh position={[0, 0, 0.4]} scale={[1, 0.6, 1.2]} material={mats.shell}>
        <sphereGeometry args={[0.56, 48, 32]} />
      </mesh>
      <mesh position={[0, 0.07, 0.42]} scale={[0.9, 0.62, 1.08]} material={mats.armour}>
        <sphereGeometry args={[0.56, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position={[0, 0.27, 0.45]} rotation={[Math.PI / 2, 0, 0]} material={mats.chrome}>
        <torusGeometry args={[0.2, 0.02, 10, 40, Math.PI]} />
      </mesh>

      <group ref={eyes} position={[0, 0.16, 0.98]}>
        {[
          [-0.12, 0.04, 0.02, 0.075],
          [0.12, 0.04, 0.02, 0.075],
          [-0.27, 0.07, -0.08, 0.045],
          [0.27, 0.07, -0.08, 0.045],
          [-0.07, 0.15, -0.12, 0.035],
          [0.07, 0.15, -0.12, 0.035],
          [-0.2, 0.17, -0.2, 0.03],
          [0.2, 0.17, -0.2, 0.03],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} material={mats.eye}>
            <sphereGeometry args={[r, 16, 12]} />
          </mesh>
        ))}
      </group>

      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.1, -0.12, 1.02]} rotation={[0.5, 0, s * -0.15]}>
          <mesh material={mats.armour} position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.18, 12]} />
          </mesh>
          <mesh material={mats.chrome} position={[0, -0.04, 0.2]} rotation={[Math.PI / 1.6, 0, 0]}>
            <coneGeometry args={[0.035, 0.18, 10]} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 0.06, -0.32]} rotation={[Math.PI / 2, 0, 0]} material={mats.chrome}>
        <cylinderGeometry args={[0.15, 0.19, 0.34, 18]} />
      </mesh>

      <group ref={abdomen} position={[0, 0.18, -1.22]}>
        <mesh scale={[A, B, C]} material={mats.shell}>
          <sphereGeometry args={[1, 64, 48]} />
        </mesh>
        <mesh position={[0, 0.05, 0]} scale={[A * 0.78, B * 0.98, C * 0.9]} material={mats.armour}>
          <sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.32]} />
        </mesh>
        {rings.map((r, i) => (
          <mesh key={i} position={[0, 0, r.z]} scale={[r.sx, r.sy, 1]} material={mats.glow}>
            <torusGeometry args={[1, 0.016, 8, 96]} />
          </mesh>
        ))}
        <Suspense fallback={null}>
          <LogoEmblem />
        </Suspense>
        <mesh position={[0, 0, -C + 0.02]} rotation={[-Math.PI / 2, 0, 0]} material={mats.chrome}>
          <coneGeometry args={[0.12, 0.22, 16]} />
        </mesh>
      </group>

      {[0, 1, 2, 3].map((i) => (
        <React.Fragment key={i}>
          <Leg side={1} index={i} mats={mats} energy={energy} still={still} />
          <Leg side={-1} index={i} mats={mats} energy={energy} still={still} />
        </React.Fragment>
      ))}
    </group>
  );
}

/** Hangs so the spider's body sits around `position` (where the hero orb used to be). */
export function HangingSpider({
  position = [0, 0, 0] as [number, number, number],
  scale = 0.78,
  still = false,
}: {
  position?: [number, number, number];
  scale?: number;
  still?: boolean;
}) {
  const mats = useMaterials();
  const swing = useRef<THREE.Group>(null);
  const hang = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const silk = useRef<THREE.Mesh>(null);
  const energy = useRef(0);
  const sim = useRef({ len: 0.5, vel: 0, px: 0, py: 0, lastX: 0, lastY: 0, spin: 0 });

  const ANCHOR_Y = 9; // above the hero frame
  const restLen = ANCHOR_Y - 1.5 * (scale / 0.78); // abdomen tip ~1.5 above the body centre

  const modelOffset = useMemo(() => {
    const s = SPINNERET.clone().applyEuler(new THREE.Euler(TILT, 0, 0)).multiplyScalar(scale);
    return [-s.x, -s.y, -s.z] as [number, number, number];
  }, [scale]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.5);
    const s = sim.current;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    const heroP = THREE.MathUtils.clamp(scrollStore.scrollY / vh, 0, 1.5);

    // drop in on load, climb back up the thread while the hero scrolls away
    const target = restLen - heroP * 4;
    if (still) {
      s.len = target;
    } else {
      const STEP = 1 / 120; // fixed sub-steps: stable and on time even at low frame rates
      for (let left = dt; left > 0; left -= STEP) {
        const h = Math.min(STEP, left);
        s.vel += (target - s.len) * 38 * h;
        s.vel *= Math.pow(0.0025, h);
        s.len += s.vel * h;
      }
    }

    const px = scrollStore.pointerX, py = scrollStore.pointerY;
    s.px += (px - s.px) * Math.min(1, dt * 3);
    s.py += (py - s.py) * Math.min(1, dt * 3);
    const moved = Math.hypot(px - s.lastX, py - s.lastY);
    s.lastX = px;
    s.lastY = py;
    const vScroll = Math.min(Math.abs(scrollStore.velocity) / 40, 1);
    const targetEnergy = Math.min(1, moved * 18 + Math.abs(s.vel) * 0.12 + vScroll * 0.6);
    energy.current += (targetEnergy - energy.current) * Math.min(1, dt * (targetEnergy > energy.current ? 8 : 1.5));

    const t = performance.now() / 1000;
    if (swing.current) {
      swing.current.rotation.z = (still ? 0 : Math.sin(t * 0.8) * 0.04) - s.px * 0.08 - s.vel * 0.004;
      swing.current.rotation.x = still ? 0 : Math.sin(t * 0.55) * 0.025 + s.py * 0.03;
    }
    if (hang.current) hang.current.position.y = -s.len;
    if (silk.current) {
      silk.current.scale.y = Math.max(0.001, s.len);
      silk.current.position.y = -s.len / 2;
    }
    if (spin.current) {
      const look = still ? 0 : Math.sin(t * 0.32) * 0.3 + s.px * 0.5;
      s.spin += (look - s.spin) * Math.min(1, dt * 2.5);
      spin.current.rotation.y = s.spin;
    }
  });

  return (
    <group position={[position[0], position[1] + ANCHOR_Y, position[2]]}>
      <group ref={swing}>
        <mesh ref={silk} material={mats.silk}>
          <cylinderGeometry args={[0.009, 0.009, 1, 6, 1, true]} />
        </mesh>
        <group ref={hang}>
          <group ref={spin}>
            <group position={modelOffset} rotation={[TILT, 0, 0]} scale={scale}>
              <SpiderBody mats={mats} energy={energy} still={still} />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
