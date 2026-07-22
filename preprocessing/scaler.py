import pandas as pd
from sklearn.preprocessing import StandardScaler
import joblib

print("=" * 60)
print("FEATURE SCALING")
print("=" * 60)

# Load development dataset
df = pd.read_csv("dataset/processed/sample_dataset.csv")

df.columns = df.columns.str.strip()

# Separate features and labels
X = df.drop("Label", axis=1)
y = df["Label"]

print("Original Feature Shape:", X.shape)

# Standardize the features
scaler = StandardScaler()

X_scaled = scaler.fit_transform(X)

print("Scaled Feature Shape:", X_scaled.shape)

# Save the scaler
joblib.dump(
    scaler,
    "saved_models/scaler.pkl"
)

# Save scaled features
scaled_df = pd.DataFrame(
    X_scaled,
    columns=X.columns
)

scaled_df["Label"] = y.values

scaled_df.to_csv(
    "dataset/processed/scaled_dataset.csv",
    index=False
)

print("\nScaler saved successfully!")

print("Scaled dataset saved successfully!")