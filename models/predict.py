import torch
import joblib

from models.gat_model import GAT
from utils.config import (
    GAT_MODEL_PATH,
    LABEL_ENCODER_PATH
)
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

    print("Model Loaded!")

    return model

def load_label_encoder():

    print("Loading Label Encoder...")

    encoder = joblib.load(
        LABEL_ENCODER_PATH
    )

    print("Label Encoder Loaded!")

    return encoder