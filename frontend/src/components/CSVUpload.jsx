import { useState } from "react";
import api from "../services/api";

function CSVUpload({ onResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post("/predict", formData);

      onResult(response.data);
    } catch (err) {
      console.error(err);
      setError("Prediction failed. Check the backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="csv-upload">
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze CSV"}
      </button>

      {error && <p>{error}</p>}
    </div>
  );
}

export default CSVUpload;