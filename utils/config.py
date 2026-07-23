from pathlib import Path

# ==========================
# Project Root
# ==========================

PROJECT_ROOT = Path(__file__).resolve().parent.parent

# ==========================
# Dataset Paths
# ==========================

DATASET_DIR = PROJECT_ROOT / "dataset"
PROCESSED_DATASET_DIR = DATASET_DIR / "processed"

MERGED_DATASET_PATH = PROCESSED_DATASET_DIR / "merged_dataset.csv"
CLEANED_DATASET_PATH = PROCESSED_DATASET_DIR / "cleaned_dataset.csv"
SAMPLE_DATASET_PATH = PROCESSED_DATASET_DIR / "sample_dataset.csv"
SCALED_DATASET_PATH = PROCESSED_DATASET_DIR / "scaled_dataset.csv"

# ==========================
# Saved Models
# ==========================

SAVED_MODELS_DIR = PROJECT_ROOT / "saved_models"

SCALER_PATH = SAVED_MODELS_DIR / "scaler.pkl"
LABEL_ENCODER_PATH = SAVED_MODELS_DIR / "label_encoder.pkl"
GAT_MODEL_PATH = SAVED_MODELS_DIR / "gat_model.pth"

# ==========================
# Graph
# ==========================

GRAPH_DIR = PROJECT_ROOT / "graph"

GRAPH_DATA_PATH = GRAPH_DIR / "graph_data.pt"