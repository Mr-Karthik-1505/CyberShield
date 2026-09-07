from fastapi import APIRouter, UploadFile, File

from backend.services.preprocessing import preprocess_csv
from backend.services.graph_service import build_graph
from backend.services.inference import GATInference


router = APIRouter()

predictor = GATInference()


@router.post("/predict")
async def predict(file: UploadFile = File(...)):

    contents = await file.read()

    # ==========================================
    # PREPROCESS UPLOADED CSV
    # ==========================================

    X_scaled, _ = preprocess_csv(contents)

    # ==========================================
    # BUILD REAL KNN GRAPH
    # ==========================================

    graph, edges = build_graph(X_scaled)

    # ==========================================
    # RUN GAT PREDICTION
    # ==========================================

    result = predictor.predict(graph)

    labels = result["labels"]
    confidence = result["confidence"]

    total_nodes = len(labels)

    # ==========================================
    # 3D VISUALIZATION
    # ==========================================

    MAX_NODES = 500
    # ------------------------------------------
    # Step 1: Select 500 real nodes
    # ------------------------------------------

    if total_nodes <= MAX_NODES:

        selected_indices = list(range(total_nodes))

    else:

        step = total_nodes / MAX_NODES

        selected_indices = [
            int(i * step)
            for i in range(MAX_NODES)
        ]

    selected_set = set(selected_indices)

    # ------------------------------------------
    # Step 2: Add actual KNN neighbours
    # ------------------------------------------

    visualization_nodes = set(selected_indices)

    for source, target in edges:

        source = int(source)
        target = int(target)

        if source in selected_set:
            visualization_nodes.add(target)

        if target in selected_set:
            visualization_nodes.add(source)

    # ------------------------------------------
    # Limit visualization if necessary
    # ------------------------------------------

    MAX_VISUALIZATION_NODES = 1500

    visualization_nodes = list(visualization_nodes)

    if len(visualization_nodes) > MAX_VISUALIZATION_NODES:

        # Always preserve the original 500 selected nodes
        remaining = [
            node
            for node in visualization_nodes
            if node not in selected_set
        ]

        remaining_limit = (
            MAX_VISUALIZATION_NODES
            - len(selected_indices)
        )

        visualization_nodes = (
            selected_indices
            + remaining[:remaining_limit]
        )

    visualization_set = set(visualization_nodes)

    # ------------------------------------------
    # Step 3: Create frontend IDs
    # ------------------------------------------

    node_mapping = {
        original_id: new_id
        for new_id, original_id
        in enumerate(visualization_nodes)
    }

    # ==========================================
    # CREATE GRAPH NODES
    # ==========================================

    graph_nodes = []

    for new_id, original_id in enumerate(visualization_nodes):

        graph_nodes.append({

            "id": new_id,

            "original_id": original_id,

            "prediction": labels[original_id],

            "confidence": round(
                float(confidence[original_id]) * 100,
                2
            )

        })

    # ==========================================
    # CREATE REAL GRAPH EDGES
    # ==========================================

    graph_edges = []

    seen_edges = set()

    for edge in edges:

        source = int(edge[0])
        target = int(edge[1])

        # Only display edges where both
        # nodes exist in the visualization

        if (
            source in visualization_set
            and target in visualization_set
        ):

            new_source = node_mapping[source]
            new_target = node_mapping[target]

            # Avoid duplicate edges

            edge_key = tuple(
                sorted([new_source, new_target])
            )

            if edge_key not in seen_edges:

                seen_edges.add(edge_key)

                graph_edges.append({

                    "source": new_source,

                    "target": new_target

                })

    # ==========================================
    # LOG GRAPH INFORMATION
    # ==========================================

    print("\n========== 3D GRAPH ==========")

    print(
        "Selected Nodes      :",
        len(selected_indices)
    )

    print(
        "Visualization Nodes :",
        len(graph_nodes)
    )

    print(
        "Visualization Edges :",
        len(graph_edges)
    )

    print(
        "Original Nodes      :",
        total_nodes
    )

    print(
        "Original Edges      :",
        len(edges)
    )

    # ==========================================
    # RETURN RESULT
    # ==========================================

    return {

        "filename": file.filename,

        "rows": total_nodes,

        "summary": result["summary"],

        "sample_predictions": [

            {

                "prediction": labels[i],

                "confidence": round(
                    float(confidence[i]) * 100,
                    2
                )

            }

            for i in range(
                min(20, total_nodes)
            )

        ],

        "graph": {

            "nodes": graph_nodes,

            "edges": graph_edges

        }

    }