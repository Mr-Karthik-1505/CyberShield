import torch
from torch_geometric.data import Data

from graph.graph_builder import (
    build_knn_graph,
    create_edge_list,
    create_edge_index
)


def build_graph(X_scaled):
    """
    Build a PyTorch Geometric KNN graph
    from the uploaded CSV features.
    """

    print("\n========== Building Graph ==========")

    # Build 10-nearest-neighbour graph
    distances, indices = build_knn_graph(
        X_scaled,
        k=10
    )

    # Create graph edges
    edges = create_edge_list(indices)

    # Convert edges to PyTorch Geometric format
    edge_index = create_edge_index(edges)

    # Create graph
    graph = Data(
        x=torch.tensor(
            X_scaled,
            dtype=torch.float
        ),
        edge_index=edge_index
    )

    print("\nGraph Built Successfully!")

    print("Nodes :", graph.num_nodes)
    print("Edges :", graph.num_edges)

    return graph, edges