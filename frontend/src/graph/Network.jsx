import GraphNode from "./GraphNode";
import GraphEdge from "./GraphEdge";
import { generateGraph } from "./graphData";
import { useMemo } from "react";
import PacketFlow from "./PacketFlow";
import { Fragment } from "react";

function Network({ graphData, onNodeSelect }) {

  const { nodes, links } = useMemo(
    () => generateGraph(graphData),
    [graphData]
  );

  return (
    <>
      {links.map((link, index) => {

        const start = nodes.find(
          (n) => n.id === link.source
        );

        const end = nodes.find(
          (n) => n.id === link.target
        );

        if (!start || !end) return null;

        return (
          <Fragment key={index}>

            <GraphEdge
              start={[
                start.x,
                start.y,
                start.z
              ]}
              end={[
                end.x,
                end.y,
                end.z
              ]}
            />

            <PacketFlow
              start={[
                start.x,
                start.y,
                start.z
              ]}
              end={[
                end.x,
                end.y,
                end.z
              ]}
            />

          </Fragment>
        );
      })}

      {nodes.map((node) => (
        <GraphNode
          key={node.id}
          node={node}
          onNodeSelect={onNodeSelect}
        />
      ))}
    </>
  );
}

export default Network;