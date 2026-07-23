import torch
from torch_geometric.data import Data
from utils.config import GRAPH_DATA_PATH

from graph.graph_utils import (
    load_scaled_dataset,
    split_features_labels,
    encode_labels,
)

from graph.graph_builder import (
    build_knn_graph,
    create_edge_list,
    create_edge_index,
)

def build_graph_dataset():

    print("Loading dataset...")

    df = load_scaled_dataset()

    X, y = split_features_labels(df)

    y, label_encoder = encode_labels(y)

    print("Building graph...")

    _, indices = build_knn_graph(X)

    edges = create_edge_list(indices)

    edge_index = create_edge_index(edges)

    X = torch.tensor(
        X.values,
        dtype=torch.float
    )

    y = torch.tensor(
        y,
        dtype=torch.long
    )

    print("\nTensor Shapes")

    print(f"X : {X.shape}")
    print(f"y : {y.shape}")
    print(f"edge_index : {edge_index.shape}")

    graph = Data(
        x=X,
        edge_index=edge_index,
        y=y
    )

    print("\nGraph Summary")
    print(graph)

    print("\nSaving graph...")

    torch.save(graph, GRAPH_DATA_PATH)

    print(f"Graph saved successfully!")

    print(f"Location : {GRAPH_DATA_PATH}")

    return graph, label_encoder

if __name__ == "__main__":
    graph, label_encoder = build_graph_dataset()