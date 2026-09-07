import { Stars } from "@react-three/drei";

function CyberBackground() {
  return (
    <>
      <color attach="background" args={["#020617"]} />

      <fog attach="fog" args={["#020617", 25, 80]} />

      <ambientLight intensity={0.8} />

      <directionalLight
        position={[20, 20, 10]}
        intensity={3}
        color="#00e5ff"
      />

      <pointLight
        position={[0, 0, 0]}
        intensity={8}
        color="#00ffff"
      />

      <Stars
        radius={200}
        depth={80}
        count={9000}
        factor={6}
        fade
      />
    </>
  );
}

export default CyberBackground;