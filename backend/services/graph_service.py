import torch
from torch_geometric.data import Data

from graph.graph_builder import (
    build_knn_graph,
    create_edge_list,
    create_edge_index
)


def build_graph(X_scaled):
    """
    Build a PyTorch Geometric graph from scaled features.
    """

    print("\n========== Building Graph ==========")

    _, indices = build_knn_graph(X_scaled)

    edges = create_edge_list(indices)

    edge_index = create_edge_index(edges)

    graph = Data(
        x=torch.tensor(
            X_scaled,
            dtype=torch.float
        ),
        edge_index=edge_index
    )

    print("\nGraph Built Successfully!")
    print(graph)

    return graph