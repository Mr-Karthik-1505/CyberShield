import pandas as pd

print("=" * 60)
print("LOADING CLEAN DATASET")
print("=" * 60)

df = pd.read_csv("dataset/processed/cleaned_dataset.csv")

print("\nDataset Shape:")
print(df.shape)

# Remove spaces from column names
df.columns = df.columns.str.strip()

# -------------------------
# Features
# -------------------------

X = df.drop("Label", axis=1)

# -------------------------
# Target
# -------------------------

y = df["Label"]

print("\nFeatures Shape:")
print(X.shape)

print("\nLabels Shape:")
print(y.shape)

print("\nAttack Classes:")

print(y.value_counts())