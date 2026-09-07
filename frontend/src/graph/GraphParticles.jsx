import { useMemo } from "react";
import { Points, PointMaterial } from "@react-three/drei";

function GraphParticles() {

  const positions = useMemo(() => {
    const arr = [];

    for (let i = 0; i < 6000; i++) {
      arr.push(
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 120
      );
    }

    return new Float32Array(arr);

  }, []);

  return (
    <Points positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#4fdfff"
        size={0.08}
        sizeAttenuation
        depthWrite={false}
        opacity={0.35}
      />
    </Points>
  );
}

export default GraphParticles;
