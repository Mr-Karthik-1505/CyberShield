import torch
import joblib
from torch_geometric.data import Data
from utils.config import (
    GRAPH_DATA_PATH,
    LABEL_ENCODER_PATH
)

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
def create_masks(num_nodes):

    torch.manual_seed(42)
    indices = torch.randperm(num_nodes)
    train_size = int(num_nodes * 0.70)
    val_size = int(num_nodes * 0.15)
    test_size = num_nodes - train_size - val_size  
    train_mask = torch.zeros(num_nodes, dtype=torch.bool)
    val_mask = torch.zeros(num_nodes, dtype=torch.bool)
    test_mask = torch.zeros(num_nodes, dtype=torch.bool) 
    train_mask[indices[:train_size]] = True
    val_mask[indices[train_size:train_size + val_size]] = True
    test_mask[indices[train_size + val_size:]] = True
    return train_mask, val_mask, test_mask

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

    # Create train, validation and test masks
    train_mask, val_mask, test_mask = create_masks(len(X))

    print("\nTensor Shapes")
    print(f"X : {X.shape}")
    print(f"y : {y.shape}")
    print(f"edge_index : {edge_index.shape}")

    graph = Data(
        x=X,
        edge_index=edge_index,
        y=y,
        train_mask=train_mask,
        val_mask=val_mask,
        test_mask=test_mask
    )

    print("\nGraph Summary")
    print(graph)

    print("\nTrain Nodes :", graph.train_mask.sum().item())
    print("Validation Nodes :", graph.val_mask.sum().item())
    print("Test Nodes :", graph.test_mask.sum().item())

    print("\nSaving graph...")

    torch.save(graph, GRAPH_DATA_PATH)

    print("Graph saved successfully!")
    print(f"Location : {GRAPH_DATA_PATH}")

    print("\nSaving Label Encoder...")

    joblib.dump(
        label_encoder,
        LABEL_ENCODER_PATH
    )

    print(f"Label Encoder saved to: {LABEL_ENCODER_PATH}")

    return graph, label_encoder


if __name__ == "__main__":
    graph, label_encoder = build_graph_dataset()