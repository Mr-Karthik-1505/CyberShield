import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { attackColors, defaultColor } from "./colors";

function GraphNode({ node, onNodeSelect }) {

  const mesh = useRef();

  useFrame(({ clock }) => {

    const t = clock.getElapsedTime();

    const pulse =
      1 + Math.sin(t * 2 + node.id) * 0.08;

    if (mesh.current) {
      mesh.current.scale.set(
        pulse,
        pulse,
        pulse
      );
    }

  });

  const color =
    attackColors[node.attack] || defaultColor;

  return (

    <mesh
      ref={mesh}
      position={[
        node.x,
        node.y,
        node.z
      ]}
      onClick={(event) => {

        event.stopPropagation();

        if (onNodeSelect) {
          onNodeSelect(node);
        }

      }}
    >

      <sphereGeometry
        args={[
          node.hub ? 0.35 : 0.16,
          32,
          32
        ]}
      />

      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={
          node.hub ? 8 : 3
        }
      />

    </mesh>

  );
}

export default GraphNode;