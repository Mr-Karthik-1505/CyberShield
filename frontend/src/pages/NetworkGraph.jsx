import { useEffect, useState } from "react";

import Header from "../components/Header";
import GraphScene from "../graph/GraphScene";
import NodeInfoPanel from "../graph/NodeInfoPanel";

function NetworkGraph() {

  const [selectedNode, setSelectedNode] =
    useState(null);

  const [graphData, setGraphData] =
    useState(null);

  useEffect(() => {

    const storedGraph =
      sessionStorage.getItem(
        "cybershield_graph"
      );

    if (storedGraph) {

      try {

        const parsedGraph =
          JSON.parse(storedGraph);

        setGraphData(parsedGraph);

        console.log(
          "Real graph loaded:",
          parsedGraph
        );

      } catch (error) {

        console.error(
          "Failed to load graph data:",
          error
        );

      }

    }

  }, []);

  return (

    <div className="h-screen overflow-hidden bg-slate-950 text-white">

      <Header />

      <div className="relative h-[calc(100vh-124px)] w-full">

        {/* 3D Graph */}

        <GraphScene
          graphData={graphData}
          onNodeSelect={setSelectedNode}
        />

        {/* Node Information */}

        <NodeInfoPanel
          node={selectedNode}
          onClose={() =>
            setSelectedNode(null)
          }
        />

      </div>

    </div>

  );
}

export default NetworkGraph;