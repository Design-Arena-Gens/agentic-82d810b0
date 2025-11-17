import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls
} from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function CameraRig() {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const targetX = Math.sin(t * 0.35) * 0.32;
    const targetY = 1.4 + Math.sin(t * 0.22) * 0.1;
    const targetZ = 4 + Math.sin(t * 0.18) * 0.22;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.05
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.05
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      0.05
    );
    state.camera.lookAt(0, 1, 0);
  });

  return null;
}

function ParrotModel() {
  const group = useRef<THREE.Group>(null);
  const leftWing = useRef<THREE.Mesh>(null);
  const rightWing = useRef<THREE.Mesh>(null);
  const head = useRef<THREE.Group>(null);
  const eyelids = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (group.current) {
      group.current.position.y = Math.sin(t * 1.2) * 0.05 + 1.15;
      group.current.rotation.z = Math.sin(t * 0.6) * 0.03;
    }
    if (leftWing.current && rightWing.current) {
      const wingAngle = Math.sin(t * 6 + Math.sin(t * 1.5)) * 0.4 + 0.2;
      leftWing.current.rotation.z = THREE.MathUtils.lerp(
        leftWing.current.rotation.z,
        wingAngle,
        delta * 5
      );
      rightWing.current.rotation.z = THREE.MathUtils.lerp(
        rightWing.current.rotation.z,
        -wingAngle,
        delta * 5
      );
    }
    if (head.current) {
      head.current.rotation.y = Math.sin(t * 2.4) * 0.5;
      head.current.rotation.x = Math.sin(t * 1.6) * 0.2 - 0.15;
      head.current.position.x = Math.sin(t * 2) * 0.08;
      head.current.position.y = Math.sin(t * 3.2) * 0.04 + 1.05;
    }
    if (eyelids.current) {
      const blink = Math.max(0, Math.sin(t * 3.5 + Math.sin(t * 1.2 * 2)));
      eyelids.current.scale.y = THREE.MathUtils.lerp(
        eyelids.current.scale.y,
        blink > 0.95 ? 0.1 : 1,
        0.3
      );
    }
  });

  const greenGradient = useMemo(() => new THREE.Color("#4ddf7a"), []);
  const wingGradient = useMemo(() => new THREE.Color("#23aa4f"), []);
  const chestGradient = useMemo(() => new THREE.Color("#fff2ae"), []);

  return (
    <group ref={group} position={[0, 1.1, 0]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.55, 1.1, 32]} />
        <meshPhysicalMaterial
          color="#34d46b"
          roughness={0.4}
          metalness={0.12}
          transmission={0.08}
        />
      </mesh>

      <mesh position={[0, 0.25, 0.2]}>
        <sphereGeometry args={[0.45, 48, 48]} />
        <meshPhysicalMaterial
          color={greenGradient}
          roughness={0.35}
          metalness={0.05}
          clearcoat={0.4}
          iridescence={0.35}
          iridescenceIOR={1.3}
        />
      </mesh>

      <mesh position={[0, -0.3, 0.35]}>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshPhysicalMaterial
          color={chestGradient}
          roughness={0.45}
          transmission={0.05}
          clearcoat={0.3}
        />
      </mesh>

      <group ref={head} position={[0, 0.6, 0.38]}>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.3, 48, 48]} />
          <meshPhysicalMaterial
            color="#81ffba"
            roughness={0.25}
            metalness={0.1}
            clearcoat={0.4}
            sheen={0.8}
            sheenRoughness={0.4}
          />
        </mesh>

        <mesh position={[0, -0.02, 0.25]} rotation={[0.1, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.04, 0.4, 32]} />
          <meshPhysicalMaterial
            color="#fdbb43"
            roughness={0.35}
            metalness={0.25}
          />
        </mesh>

        <mesh position={[0, -0.01, 0.38]} rotation={[0.9, 0, 0]}>
          <coneGeometry args={[0.08, 0.22, 32]} />
          <meshPhysicalMaterial color="#f46d24" roughness={0.3} />
        </mesh>

        <mesh position={[0.12, 0.12, 0.08]}>
          <sphereGeometry args={[0.05, 24, 24]} />
          <meshStandardMaterial color="#101820" />
        </mesh>
        <mesh position={[-0.12, 0.12, 0.08]}>
          <sphereGeometry args={[0.05, 24, 24]} />
          <meshStandardMaterial color="#101820" />
        </mesh>

        <mesh ref={eyelids} position={[0, 0.13, 0.05]} scale={[1, 1, 1]}>
          <sphereGeometry args={[0.31, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color="#39f088" transparent opacity={0.7} />
        </mesh>
      </group>

      <mesh ref={leftWing} position={[0.42, -0.1, 0]} rotation={[0, 0, 0.2]}>
        <sphereGeometry args={[0.34, 32, 32, Math.PI / 2, Math.PI, 0, Math.PI]} />
        <meshPhysicalMaterial
          color={wingGradient}
          roughness={0.45}
          metalness={0.1}
          sheen={0.65}
          sheenRoughness={0.3}
        />
      </mesh>

      <mesh ref={rightWing} position={[-0.42, -0.1, 0]} rotation={[0, 0, -0.2]}>
        <sphereGeometry args={[0.34, 32, 32, Math.PI / 2, Math.PI, 0, Math.PI]} />
        <meshPhysicalMaterial
          color={wingGradient}
          roughness={0.45}
          metalness={0.1}
          sheen={0.65}
          sheenRoughness={0.3}
        />
      </mesh>

      <mesh position={[0, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 2.4, 16]} />
        <meshStandardMaterial color="#a8744c" roughness={0.7} metalness={0.05} />
      </mesh>
    </group>
  );
}

const FEATHER_COUNT = 70;

function FeatherField() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(() => {
    const entries: {
      position: THREE.Vector3;
      rotation: THREE.Euler;
      scale: THREE.Vector3;
      flutterOffset: number;
      color: THREE.Color;
    }[] = [];
    const palette = ["#94ffcf", "#72f7b2", "#54e294", "#3ec67e", "#fff6cc"];
    for (let i = 0; i < FEATHER_COUNT; i++) {
      entries.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 1.8,
          0.4 + Math.random() * 1.2,
          Math.random() * 0.6 - 0.3
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale: new THREE.Vector3(
          0.05 + Math.random() * 0.04,
          0.12 + Math.random() * 0.05,
          0.05 + Math.random() * 0.04
        ),
        flutterOffset: Math.random() * Math.PI * 2,
        color: new THREE.Color(palette[i % palette.length])
      });
    }
    return entries;
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    data.forEach((entry, index) => {
      dummy.position.copy(entry.position);
      dummy.rotation.copy(entry.rotation);
      dummy.scale.copy(entry.scale);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(index, dummy.matrix);
      ref.current!.setColorAt(index, entry.color);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) {
      ref.current.instanceColor.needsUpdate = true;
    }
  }, [data, dummy]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    data.forEach((entry, index) => {
      const flutter = Math.sin(t * 6 + entry.flutterOffset) * 0.15;
      const sway = Math.sin(t * 1.5 + entry.flutterOffset) * 0.05;

      dummy.position.copy(entry.position);
      dummy.position.y += flutter * 0.1;
      dummy.position.x += sway * 0.05;

      dummy.rotation.set(
        entry.rotation.x + flutter * 0.2,
        entry.rotation.y + sway * 0.3,
        entry.rotation.z + Math.sin(t * 2 + index) * 0.05
      );

      dummy.scale.set(
        entry.scale.x,
        entry.scale.y * (1 + Math.sin(t * 3 + index) * 0.15),
        entry.scale.z
      );

      dummy.updateMatrix();
      ref.current!.setMatrixAt(index, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, FEATHER_COUNT]}>
      <coneGeometry args={[0.08, 0.22, 3, 1, true]} />
      <meshBasicMaterial vertexColors transparent opacity={0.5} />
    </instancedMesh>
  );
}

function LivingRoomSet() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.85, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#222429" roughness={0.9} />
      </mesh>

      <mesh position={[0, 0.25, -2.2]}>
        <boxGeometry args={[6, 3.5, 0.1]} />
        <meshStandardMaterial color="#2b2d34" roughness={0.8} />
      </mesh>

      <mesh position={[1.8, 0.3, -2.1]}>
        <boxGeometry args={[1.6, 1.2, 0.05]} />
        <meshStandardMaterial color="#1e1f26" roughness={0.7} metalness={0.15} />
      </mesh>

      <mesh position={[-1.4, 0.5, -2.1]}>
        <boxGeometry args={[1.6, 1.6, 0.05]} />
        <meshStandardMaterial color="#3d2f25" roughness={0.85} />
      </mesh>

      <mesh position={[-1.4, 0.5, -2.09]}>
        <planeGeometry args={[1.4, 1.4]} />
        <meshStandardMaterial color="#65412f" emissive="#b06a43" emissiveIntensity={0.2} />
      </mesh>

      <group position={[1.8, 0.2, -2.05]}>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.3, 16]} />
          <meshStandardMaterial color="#705144" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#407f6f" roughness={0.6} metalness={0.2} />
        </mesh>
      </group>

      <group position={[0, 1.4, -2]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[4, 1.4, 0.02]} />
          <meshStandardMaterial color="#ebf3ff" emissive="#fff0d1" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, 0, -0.04]}>
          <planeGeometry args={[1.6, 1.2]} />
          <meshBasicMaterial color="#7ab8ff" transparent opacity={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function GlowStrips() {
  return (
    <group position={[0, 1.2, -1.2]}>
      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[4.5, 0.03, 0.05]} />
        <meshBasicMaterial color="#5f8bff" />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[4.5, 0.03, 0.05]} />
        <meshBasicMaterial color="#54fcb2" />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4.5, 0.03, 0.05]} />
        <meshBasicMaterial color="#ffd66c" />
      </mesh>
    </group>
  );
}

function LightSweep() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.x = Math.sin(t * 0.65) * 1.6;
    ref.current.position.y = 0.3 + Math.sin(t * 0.8) * 0.4;
    ref.current.rotation.z = Math.sin(t * 0.7) * 0.4;
  });

  return (
    <mesh ref={ref} position={[0, 0.5, -1.7]}>
      <planeGeometry args={[3, 1]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.08} />
    </mesh>
  );
}

export default function ParrotScene() {
  return (
    <div className="parrot-scene">
      <Canvas
        camera={{ position: [0, 1.6, 4.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <color attach="background" args={["#0d1017"]} />
        <fog attach="fog" args={["#0d1017", 10, 30]} />

        <group>
          <Environment frames={60}>
            <Lightformer
              intensity={2}
              position={[5, 5, -5]}
              scale={[6, 6, 1]}
              color="#ffffff"
            />
            <Lightformer
              intensity={1.6}
              position={[-5, 2, -4]}
              scale={[4, 4, 1]}
              color="#5fffd8"
            />
          </Environment>
        </group>

        <pointLight position={[1.5, 2, 2]} intensity={1.2} color="#ffe9bb" />
        <spotLight
          position={[-1.2, 2.5, 2.3]}
          angle={0.6}
          penumbra={0.6}
          intensity={1.4}
          color="#9df5e9"
          castShadow
        />
        <spotLight
          position={[2, 3, 1.5]}
          angle={0.4}
          intensity={0.8}
          color="#ffd56b"
        />

        <CameraRig />
        <LivingRoomSet />
        <GlowStrips />
        <LightSweep />
        <ParrotModel />
        <FeatherField />

        <ContactShadows
          position={[0, -0.85, 0]}
          opacity={0.6}
          scale={7}
          blur={2.2}
          far={2.2}
        />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}
