import pandas as pd
import joblib
from sklearn.preprocessing import StandardScaler

from utils.config import (
    SAMPLE_DATASET_PATH,
    SCALED_DATASET_PATH,
    SCALER_PATH
)


def train_scaler():
    """
    Train a StandardScaler using the training dataset
    and save both the scaler and the scaled dataset.
    """

    print("=" * 60)
    print("FEATURE SCALING")
    print("=" * 60)

    df = pd.read_csv(SAMPLE_DATASET_PATH)

    df.columns = df.columns.str.strip()

    X = df.drop("Label", axis=1)
    y = df["Label"]

    print(f"Original Feature Shape : {X.shape}")

    scaler = StandardScaler()

    X_scaled = scaler.fit_transform(X)

    print(f"Scaled Feature Shape   : {X_scaled.shape}")

    joblib.dump(
        scaler,
        SCALER_PATH
    )

    scaled_df = pd.DataFrame(
        X_scaled,
        columns=X.columns
    )

    scaled_df["Label"] = y.values

    scaled_df.to_csv(
        SCALED_DATASET_PATH,
        index=False
    )

    print("\nScaler saved successfully!")
    print("Scaled dataset saved successfully!")


def load_scaler():
    """
    Load the saved StandardScaler.
    """

    return joblib.load(SCALER_PATH)


def scale_features(X):
    """
    Scale new data using the trained scaler.
    Used during inference/backend.
    """

    scaler = load_scaler()

    return scaler.transform(X)


if __name__ == "__main__":
    train_scaler()