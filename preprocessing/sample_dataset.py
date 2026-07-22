import pandas as pd
from sklearn.model_selection import train_test_split

print("=" * 60)
print("CREATING DEVELOPMENT DATASET")
print("=" * 60)

# Load cleaned dataset
df = pd.read_csv("dataset/processed/cleaned_dataset.csv")

df.columns = df.columns.str.strip()

print("Original Shape:", df.shape)

# Take approximately 10% of the data while preserving class distribution
sample_df, _ = train_test_split(
    df,
    train_size=0.10,
    stratify=df["Label"],
    random_state=42
)

print("\nSample Shape:", sample_df.shape)

print("\nClass Distribution:")

print(sample_df["Label"].value_counts())

sample_df.to_csv(
    "dataset/processed/sample_dataset.csv",
    index=False
)

print("\nDevelopment dataset created successfully!")