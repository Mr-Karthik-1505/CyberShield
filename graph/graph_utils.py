import pandas as pd
import torch
from sklearn.preprocessing import LabelEncoder

from utils.config import SCALED_DATASET_PATH


def load_scaled_dataset():
    """
    Load the scaled dataset.
    """

    df = pd.read_csv(SCALED_DATASET_PATH)

    df.columns = df.columns.str.strip()

    return df


def split_features_labels(df):
    """
    Separate features and labels.
    """

    X = df.drop("Label", axis=1)

    y = df["Label"]

    return X, y


def encode_labels(labels):
    """
    Convert text labels into integers.
    """

    encoder = LabelEncoder()

    encoded_labels = encoder.fit_transform(labels)

    return encoded_labels, encoder


def save_graph(data, path):
    """
    Save the graph to disk.
    """

    torch.save(data, path)


if __name__ == "__main__":
    df = load_scaled_dataset()

    print(df.head())

    print("\nShape:", df.shape)