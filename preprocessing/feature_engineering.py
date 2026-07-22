import pandas as pd

df = pd.read_csv("dataset/processed/cleaned_dataset.csv")
df.columns = df.columns.str.strip()

print(df.columns.tolist())