from fastapi import APIRouter, UploadFile, File

from backend.services.preprocessing import preprocess_csv
from backend.services.graph_service import build_graph
from backend.services.inference import GATInference

router = APIRouter()

predictor = GATInference()


@router.post("/predict")
async def predict(file: UploadFile = File(...)):

    contents = await file.read()

    X_scaled, _ = preprocess_csv(contents)

    graph = build_graph(X_scaled)

    result = predictor.predict(graph)

    return {
        "filename": file.filename,
        "rows": len(result["labels"]),
        "summary": result["summary"],
        "sample_predictions": [
            {
                "prediction": result["labels"][i],
                "confidence": round(
                    float(result["confidence"][i]) * 100,
                    2
                )
            }
            for i in range(min(20, len(result["labels"])))
        ]
    }