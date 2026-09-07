import { attackColors } from "./colors";

export function generateGraph(graphData = null) {
  // If backend graph data is available, use the REAL graph
  if (
    graphData &&
    graphData.nodes &&
    graphData.edges &&
    graphData.nodes.length > 0
  ) {
    const nodes = graphData.nodes.map((node, index) => {
      const angle =
        (index / graphData.nodes.length) * Math.PI * 2;

      const radius =
        8 + Math.random() * 8;

      const height =
        (Math.random() - 0.5) * 14;

      return {
        id: node.id,

        // Backend sends "prediction"
        attack: node.prediction,

        confidence: node.confidence,

        hub: false,

        x: Math.cos(angle) * radius,
        y: height,
        z: Math.sin(angle) * radius,
      };
    });

    const links = graphData.edges.map((edge) => ({
      source: edge.source,
      target: edge.target,
    }));

    return {
      nodes,
      links,
    };
  }

  // Fallback demo graph
  return generateDemoGraph();
}


/*
 * Demo graph
 * Used only if backend graph data is unavailable.
 */

function generateDemoGraph() {
  const nodes = [];
  const links = [];

  const attacks = Object.keys(attackColors);

  const count = 50;

  for (let i = 0; i < count; i++) {
    const attack =
      attacks[
        Math.floor(
          Math.random() * attacks.length
        )
      ];

    const angle =
      (i / count) * Math.PI * 2;

    const radius =
      8 + Math.random() * 5;

    nodes.push({
      id: i,

      attack,

      confidence:
        (75 + Math.random() * 25).toFixed(2),

      hub: false,

      x: Math.cos(angle) * radius,

      y: (Math.random() - 0.5) * 10,

      z: Math.sin(angle) * radius,
    });

    if (i > 0) {
      links.push({
        source: i - 1,
        target: i,
      });
    }
  }

  return {
    nodes,
    links,
  };
}