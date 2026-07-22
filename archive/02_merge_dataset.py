import os
import pandas as pd

# Folder containing all CSV files
folder_path = "dataset/raw"

# Get all CSV files
csv_files = [file for file in os.listdir(folder_path) if file.endswith(".csv")]

# Empty list to store dataframes
dataframes = []

print("=" * 60)
print("READING CSV FILES")
print("=" * 60)

for file in csv_files:
    print(f"Reading: {file}")

    file_path = os.path.join(folder_path, file)

    df = pd.read_csv(file_path)

    # Remove spaces from column names
    df.columns = df.columns.str.strip()

    dataframes.append(df)

print("\nAll files loaded successfully!")

print("\nMerging all datasets...")

merged_df = pd.concat(dataframes, ignore_index=True)

print("Merge completed!")

print("\nDataset Shape:")
print(merged_df.shape)

# Save merged dataset
output_path = "dataset/processed/merged_dataset.csv"

merged_df.to_csv(output_path, index=False)

print("\nMerged dataset saved successfully!")
print(output_path)