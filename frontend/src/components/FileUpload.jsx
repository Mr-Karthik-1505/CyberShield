import { useState } from "react";
import { predictFile } from "../services/api";

function FileUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await predictFile(file);

      setResult(data);
      console.log("Prediction result:", data);
    } catch (err) {
      console.error(err);
      setError("Prediction failed. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze CSV"}
      </button>

      {error && <p>{error}</p>}

      {result && (
        <div>
          <h3>Prediction Result</h3>

          <p>File: {result.filename}</p>
          <p>Rows: {result.rows}</p>

          <pre>
            {JSON.stringify(result.summary, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default FileUpload;