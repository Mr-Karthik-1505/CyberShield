import "./PredictionTable.css";
function PredictionTable({ predictions = [] }) {
  if (!predictions.length) {
    return (
      <div className="prediction-table empty">
        No predictions available
      </div>
    );
  }

  return (
    <div className="prediction-table">
      <div className="table-header">
        <span>#</span>
        <span>Prediction</span>
        <span>Confidence</span>
        <span>Status</span>
      </div>

      {predictions.map((item, index) => {
        const isBenign = item.prediction === "BENIGN";

        return (
          <div className="table-row" key={index}>
            <span>{index + 1}</span>

            <span
              className={
                isBenign
                  ? "prediction benign"
                  : "prediction threat"
              }
            >
              {item.prediction}
            </span>

            <span>
              {Number(item.confidence).toFixed(2)}%
            </span>

            <span
              className={
                isBenign
                  ? "status safe"
                  : "status danger"
              }
            >
              {isBenign ? "SAFE" : "THREAT"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default PredictionTable;