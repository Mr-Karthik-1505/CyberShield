import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import CyberBackground from "./CyberBackground";
import GraphParticles from "./GraphParticles";
import Network from "./Network";
import BloomEffects from "./BloomEffects";
import CameraRig from "./CameraRig";

function GraphScene({
  graphData,
  onNodeSelect
}) {

  return (
    <Canvas
      className="w-full h-full"
      camera={{
        position: [0, 8, 24],
        fov: 60
      }}
    >

      <color
        attach="background"
        args={["#020617"]}
      />

      <fog
        attach="fog"
        args={["#020617", 30, 120]}
      />

      <ambientLight intensity={0.35} />

      <pointLight
        position={[0, 25, 0]}
        intensity={90}
        color="#00d9ff"
      />

      <pointLight
        position={[15, -15, 20]}
        intensity={45}
        color="#3b82f6"
      />

      <CyberBackground />

      <GraphParticles />

      <Network
        graphData={graphData}
        onNodeSelect={onNodeSelect}
      />

      <BloomEffects />

      <CameraRig />

      <OrbitControls
        enablePan
        enableZoom
        autoRotate={false}
      />

    </Canvas>
  );
}

export default GraphScene;