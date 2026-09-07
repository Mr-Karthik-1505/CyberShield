import ForceGraph3D from "react-force-graph-3d";
import SpriteText from "three-spritetext";
import { useMemo, useRef } from "react";

import { generateGraph } from "./graphData";
import { attackColors, defaultColor } from "./colors";

function ForceGraph() {
  const fgRef = useRef();

  const graph = useMemo(() => generateGraph(), []);

  return (
    <ForceGraph3D
      ref={fgRef}
      graphData={{
        nodes: graph.nodes.map((n) => ({
            ...n,
            x: n.x,
            y: n.y,
            z: n.z,
            fx: n.x,
            fy: n.y,
            fz: n.z,
        })),
        links: graph.links,
    }}
      backgroundColor="#020617"

      // -----------------------------
      // NODE APPEARANCE
      // -----------------------------
      nodeLabel={(node) =>
        `${node.attack}
Confidence: ${node.confidence}%`
      }

      nodeAutoColorBy="attack"

        nodeColor={(node) =>
        node.hub
            ? "#ffffff"
            : attackColors[node.attack] || defaultColor
        }

      nodeOpacity={1}

      nodeVal={(node) => (node.hub ? 20 : 6)}

      nodeResolution={40}

      nodeThreeObject={(node) => {
        const sprite = new SpriteText("");

        sprite.backgroundColor = "transparent";
        sprite.color =
          attackColors[node.attack] || defaultColor;

        sprite.textHeight = 0;

        return sprite;
      }}

      // -----------------------------
      // LINKS
      // -----------------------------
      linkColor={() => "#00e5ff"}

      linkWidth={1.8}

      linkOpacity={0.65}

      // Moving particles
      linkDirectionalParticles={2}

      linkDirectionalParticleWidth={3}

      linkDirectionalParticleSpeed={0.004}

      linkDirectionalParticleColor={() => "#00ffff"}

      // -----------------------------
      // PHYSICS
      // -----------------------------
      cooldownTicks={300}

      d3VelocityDecay={0.15}

      d3AlphaDecay={0.015}

      // -----------------------------
      // INTERACTION
      // -----------------------------
      enableNodeDrag={true}

      showNavInfo={false}

      onNodeHover={(node) => {
        document.body.style.cursor =
          node ? "pointer" : "default";
      }}

      onNodeClick={(node) => {
        fgRef.current.cameraPosition(
          {
            x: node.x * 1.6,
            y: node.y * 1.6,
            z: node.z * 1.6,
          },
          node,
          1200
        );
      }}
    />
  );
}

export default ForceGraph;