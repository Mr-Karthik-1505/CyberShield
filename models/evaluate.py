import torch
import joblib
from models.gat_model import GAT
from utils.config import (
    GRAPH_DATA_PATH,
    GAT_MODEL_PATH,
    LABEL_ENCODER_PATH
)
from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    precision_score,
    recall_score,
    f1_score
)

def load_graph():

    print("Loading graph...")

    graph = torch.load(
        GRAPH_DATA_PATH,
        weights_only=False
    )

    print("Graph loaded!")

    return graph

def load_model():

    print("Loading trained model...")

    model = GAT()

    model.load_state_dict(
        torch.load(
            GAT_MODEL_PATH,
            weights_only=True
        )
    )

    model.eval()

    print("Model loaded!")

    return model

def load_label_encoder():

    print("Loading Label Encoder...")

    label_encoder = joblib.load(
        LABEL_ENCODER_PATH
    )

    print("Label Encoder loaded!")

    return label_encoder

def evaluate():

    graph = load_graph()

    model = load_model()

    label_encoder = load_label_encoder()

    with torch.no_grad():

        output = model(
            graph.x,
            graph.edge_index
        )

        pred = output.argmax(dim=1)

        y_true = graph.y[graph.test_mask].cpu().numpy()
        y_pred = pred[graph.test_mask].cpu().numpy()

        correct = (
            pred[graph.test_mask]
            ==
            graph.y[graph.test_mask]
        ).sum().item()

        test_acc = correct / graph.test_mask.sum().item()

        precision = precision_score(
            y_true,
            y_pred,
            average="weighted",
            zero_division=0
        )

        recall = recall_score(
            y_true,
            y_pred,
            average="weighted",
            zero_division=0
        )

        f1 = f1_score(
            y_true,
            y_pred,
            average="weighted",
            zero_division=0
        )
        print("\nEvaluation Results")
        print("-" * 30)
        print(f"Test Accuracy : {test_acc:.4f}")
        print(f"Precision     : {precision:.4f}")
        print(f"Recall        : {recall:.4f}")
        print(f"F1 Score      : {f1:.4f}")

        print("\nClassification Report")
        print("-" * 30)

        labels = list(range(len(label_encoder.classes_)))

        print(
            classification_report(
                y_true,
                y_pred,
                labels=labels,
                target_names=label_encoder.classes_,
                zero_division=0
            )
        )
        cm = confusion_matrix(
            y_true,
            y_pred,
            labels=labels
        )

        print("\nConfusion Matrix")
        print("-" * 30)
        print(cm)

if __name__ == "__main__":

    evaluate()