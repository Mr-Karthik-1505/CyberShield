from collections import Counter
import torch
import joblib

from models.gat_model import GAT
from utils.config import (
    GAT_MODEL_PATH,
    LABEL_ENCODER_PATH
)


class GATInference:

    def __init__(self):

        print("Loading trained GAT model...")

        self.model = GAT()

        self.model.load_state_dict(
            torch.load(
                GAT_MODEL_PATH,
                weights_only=True
            )
        )

        self.model.eval()

        print("Model Loaded!")

        self.encoder = joblib.load(
            LABEL_ENCODER_PATH
        )

        print("Label Encoder Loaded!")

    def predict(self, graph):

        with torch.no_grad():

            output = self.model(
                graph.x,
                graph.edge_index
            )

            probabilities = torch.softmax(
                output,
                dim=1
            )

            confidence, pred = torch.max(
                probabilities,
                dim=1
            )

            labels = self.encoder.inverse_transform(
                pred.cpu().numpy()
            )

            # Normalize attack names
            labels = [
                label.replace("�", "-")
                    .replace("–", "-")
                    .replace("—", "-")
                    .strip()
                for label in labels
            ]

            summary = dict(Counter(labels))

        return {
            "labels": labels,
            "confidence": confidence.cpu().numpy(),
            "summary": summary
        }