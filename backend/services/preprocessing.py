import numpy as np
import pandas as pd
from io import StringIO

from preprocessing.scaler import scale_features


def preprocess_csv(file_bytes):
    """
    Read, clean and scale an uploaded CSV file.
    """

    # Read uploaded CSV
    csv_data = StringIO(file_bytes.decode("utf-8"))

    df = pd.read_csv(csv_data)

    # Remove extra spaces from column names
    df.columns = df.columns.str.strip()

    print("\n========== Uploaded Dataset ==========")
    print("Rows    :", df.shape[0])
    print("Columns :", df.shape[1])

    # Separate features
    if "Label" in df.columns:
        X = df.drop("Label", axis=1)
    else:
        X = df.copy()

    # -----------------------------
    # Clean the data
    # -----------------------------

    # Replace infinity values
    X = X.replace([np.inf, -np.inf], np.nan)

    # Count NaN values before filling
    nan_count = X.isna().sum().sum()

    # Fill NaN values
    X = X.fillna(0)

    # Check again
    remaining_nan = X.isna().sum().sum()

    inf_count = np.isinf(X.to_numpy()).sum()

    print("\n========== Data Cleaning ==========")
    print(f"NaN values found      : {nan_count}")
    print(f"Remaining NaN values  : {remaining_nan}")
    print(f"Infinity values       : {inf_count}")

    print("\n========== Feature Information ==========")
    print(f"Feature Count : {X.shape[1]}")

    print("\nFirst 10 Features:")
    print(X.columns[:10].tolist())

    # -----------------------------
    # Scale features
    # -----------------------------

    X_scaled = scale_features(X)

    print("\n========== Scaling ==========")
    print("Scaled Shape :", X_scaled.shape)

    return X_scaled, X.columns.tolist()