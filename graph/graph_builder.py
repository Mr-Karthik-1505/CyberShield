import torch
import numpy as np
from sklearn.neighbors import NearestNeighbors

from graph.graph_utils import (
    load_scaled_dataset,
    split_features_labels,
    encode_labels,
)

def add_new_node(graph, new_node, k=9):
    """
    Add a new node to an existing graph.

    Parameters
    ----------
    graph : torch_geometric.data.Data
    new_node : numpy.ndarray or torch.Tensor
        Shape: (78,)
    k : int
        Number of nearest neighbours.

    Returns
    -------
    Updated graph
    """

    if isinstance(new_node, np.ndarray):
        new_node = torch.tensor(
            new_node,
            dtype=torch.float
        )

    if new_node.dim() == 1:
        new_node = new_node.unsqueeze(0)

    graph.x = torch.cat(
        [graph.x, new_node],
        dim=0
    )

    return graph

def build_knn_graph(X, k=10):
    """
    Build a k-Nearest Neighbors graph.
    """

    print("\nBuilding k-Nearest Neighbors model...")

    knn = NearestNeighbors(
        n_neighbors=k,
        metric="euclidean"
    )

    print("Preparing neighbor search...")

    knn.fit(X)

    print("Neighbor search is ready!")

    print("\nFinding nearest neighbors...")

    distances, indices = knn.kneighbors(X)

    print("Nearest neighbors found!")

    return distances, indices

def create_edge_list(indices):
    """
    Create a list of graph edges from k-NN indices.
    """

    edges = []

    for node in range(len(indices)):

        for neighbor in indices[node][1:]:

            edges.append([node, int(neighbor)])

    return edges

def create_edge_index(edges):
    """
    Convert the edge list into a PyTorch edge_index tensor.
    """

    edge_index = torch.tensor(
        edges,
        dtype=torch.long
    ).t().contiguous()

    return edge_index

def main():

    print("Loading scaled dataset...")

    df = load_scaled_dataset()

    print("Dataset loaded successfully!")

    X, y = split_features_labels(df)

    y, label_encoder = encode_labels(y)

    print(f"\nNumber of Classes : {len(label_encoder.classes_)}")

    print("\nAttack Classes:")

    for i, attack in enumerate(label_encoder.classes_):
        print(f"{i} -> {attack}")

    print(f"\nFeature Matrix Shape : {X.shape}")
    print(f"Label Vector Shape   : {y.shape}")

    distances, indices = build_knn_graph(X)

    edges = create_edge_list(indices)

    edge_index = create_edge_index(edges)

    print(f"\nEdge Index Shape : {edge_index.shape}")

    print("\nFirst 10 Columns of edge_index:")

    print(edge_index[:, :10])
    
    print(f"\nTotal Edges : {len(edges)}")

    print("\nFirst 10 Edges:")

    for edge in edges[:10]:
        print(edge)

    print(f"\nDistance Matrix Shape : {distances.shape}")
    print(f"Indices Matrix Shape  : {indices.shape}")

    print("\nFirst Node Neighbors:")
    print(indices[0])

    print("\nDistances:")
    print(distances[0])

if __name__ == "__main__":
    main()