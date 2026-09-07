import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useMemo } from "react";

function PacketFlow({ start, end, color = "#00ffff", speed = 0.25 }) {
  const mesh = useRef();

  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);

  const offset = useMemo(() => Math.random(), []);

  useFrame(({ clock }) => {
    const t = (clock.getElapsedTime() * speed + offset) % 1;

    mesh.current.position.lerpVectors(
      startVec,
      endVec,
      t
    );
  });

    return (
    <mesh ref={mesh}>
        <sphereGeometry args={[0.025, 12, 12]} />

        <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.8}
        />
    </mesh>
    );
}

export default PacketFlow;