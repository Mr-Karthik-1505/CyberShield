import pandas as pd
import numpy as np

print("=" * 60)
print("LOADING MERGED DATASET")
print("=" * 60)

df = pd.read_csv("dataset/processed/merged_dataset.csv")

print("\nOriginal Shape:")
print(df.shape)

# ----------------------------------
# Remove extra spaces from column names
# ----------------------------------

df.columns = df.columns.str.strip()

# ----------------------------------
# Remove duplicate rows
# ----------------------------------

duplicates = df.duplicated().sum()

print("\nDuplicate Rows Found:", duplicates)

df = df.drop_duplicates()

print("Shape After Removing Duplicates:")
print(df.shape)

# ----------------------------------
# Replace Infinity values
# ----------------------------------

df.replace([np.inf, -np.inf], np.nan, inplace=True)

# ----------------------------------
# Check Missing Values
# ----------------------------------

missing = df.isnull().sum().sum()

print("\nTotal Missing Values:", missing)

# ----------------------------------
# Remove rows with missing values
# ----------------------------------

df.dropna(inplace=True)

print("\nFinal Shape:")
print(df.shape)

# ----------------------------------
# Save Clean Dataset
# ----------------------------------

df.to_csv("dataset/processed/cleaned_dataset.csv", index=False)

print("\n✅ Clean dataset saved successfully!")