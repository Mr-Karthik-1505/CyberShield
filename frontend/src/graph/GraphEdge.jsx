import { Line } from "@react-three/drei";
import PacketFlow from "./PacketFlow";

function GraphEdge({ start, end }) {
  return (
    <>
      {/* Network Connection */}
      <Line
        points={[start, end]}
        color="#00e5ff"
        lineWidth={1.2}
        transparent
        opacity={0.35}
      />

      {/* Forward Packets */}
      {Array.from({ length: 3 }).map((_, i) => (
        <PacketFlow
          key={`forward-${i}`}
          start={start}
          end={end}
          speed={0.12 + Math.random() * 0.2}
          color="#00ffff"
        />
      ))}

      {/* Reverse Packets */}
      {Array.from({ length: 1 }).map((_, i) => (
        <PacketFlow
          key={`reverse-${i}`}
          start={end}
          end={start}
          speed={0.18 + Math.random() * 0.35}
          color="#ffffff"
        />
      ))}
    </>
  );
}

export default GraphEdge;