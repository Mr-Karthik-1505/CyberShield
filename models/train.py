import torch
import torch.nn as nn

from models.gat_model import GAT
from utils.config import GRAPH_DATA_PATH, GAT_MODEL_PATH


def load_graph():

    print("Loading graph...")

    graph = torch.load(
        GRAPH_DATA_PATH,
        weights_only=False
    )

    print("Graph loaded successfully!")
    print(graph)

    return graph


def create_model():

    print("\nCreating GAT Model...")

    model = GAT()

    print(model)

    return model


def validate(model, graph):

    model.eval()

    with torch.no_grad():

        output = model(
            graph.x,
            graph.edge_index
        )

        pred = output.argmax(dim=1)

        correct = (
            pred[graph.val_mask]
            ==
            graph.y[graph.val_mask]
        ).sum().item()

        val_acc = correct / graph.val_mask.sum().item()

    return val_acc


def train():

    graph = load_graph()

    print("\nDataset Split")
    print(f"Train Nodes      : {graph.train_mask.sum().item()}")
    print(f"Validation Nodes : {graph.val_mask.sum().item()}")
    print(f"Test Nodes       : {graph.test_mask.sum().item()}")

    model = create_model()

    criterion = nn.CrossEntropyLoss()

    optimizer = torch.optim.Adam(
        model.parameters(),
        lr=0.001
    )

    epochs = 30

    best_val_acc = 0.0

    for epoch in range(epochs):

        model.train()

        output = model(
            graph.x,
            graph.edge_index
        )

        loss = criterion(
            output[graph.train_mask],
            graph.y[graph.train_mask]
        )

        optimizer.zero_grad()

        loss.backward()

        optimizer.step()

        pred = output.argmax(dim=1)

        correct = (
            pred[graph.train_mask]
            ==
            graph.y[graph.train_mask]
        ).sum().item()

        train_acc = correct / graph.train_mask.sum().item()

        val_acc = validate(
            model,
            graph
        )

        if val_acc > best_val_acc:

            best_val_acc = val_acc

            torch.save(
                model.state_dict(),
                GAT_MODEL_PATH
            )

            print(
                f"✅ Best Model Saved at Epoch {epoch+1} "
                f"(Validation Accuracy: {val_acc:.4f})"
            )

        print(
            f"Epoch [{epoch+1}/{epochs}] "
            f"Loss: {loss.item():.4f} "
            f"Train Accuracy: {train_acc:.4f} "
            f"Validation Accuracy: {val_acc:.4f}"
        )

    print("\nTraining Complete!")
    print(f"Best Validation Accuracy: {best_val_acc:.4f}")


if __name__ == "__main__":
    train()