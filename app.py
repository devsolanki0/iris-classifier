from pathlib import Path
from flask import Flask, request, jsonify
import math
import pandas as pd
import joblib

# Initialize Flask application
app = Flask(__name__)

# Load the saved ML model
MODEL_PATH = Path(__file__).resolve().parent / "model.pkl"
saved_data = joblib.load(MODEL_PATH)

model = saved_data["model"]
target_names = saved_data["target_names"]
feature_names = saved_data["feature_names"]


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


# Home endpoint
@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "ML Prediction API is running!"
    })


# Model metadata endpoint
@app.route("/metadata", methods=["GET"])
def metadata():

    importances = getattr(model, "feature_importances_", None)
    feature_importance = (
        {
            feature: round(float(score) * 100, 2)
            for feature, score in zip(feature_names, importances)
        }
        if importances is not None
        else {}
    )

    return jsonify({
        "model_type": type(model).__name__,
        "feature_names": feature_names,
        "target_names": target_names,
        "feature_importance": feature_importance,
    })


# Prediction endpoint
@app.route("/predict", methods=["POST", "OPTIONS"])
def predict():

    if request.method == "OPTIONS":
        return ("", 204)

    # Receive JSON input
    data = request.get_json(silent=True)

    if not isinstance(data, dict) or not data:
        return jsonify({
            "error": "JSON input required"
        }), 400

    # Check for missing features
    missing = [
        feature for feature in feature_names
        if feature not in data
    ]

    if missing:
        return jsonify({
            "error": "Missing input features",
            "missing_features": missing
        }), 400

    try:

        parsed_values = []
        for feature in feature_names:
            raw_val = data[feature]
            if isinstance(raw_val, bool):
                raise ValueError(f"Invalid numeric value for '{feature}'")
            value = float(raw_val)
            if not math.isfinite(value):
                raise ValueError(f"Invalid numeric value for '{feature}'")
            parsed_values.append(value)

        # Convert JSON input into a DataFrame
        input_data = pd.DataFrame(
            [parsed_values],
            columns=feature_names
        )

        # Generate prediction
        prediction = model.predict(input_data)[0]

        # Calculate prediction confidence
        probabilities = model.predict_proba(input_data)[0]

        # Prepare response
        result = {
            "predicted_species": target_names[prediction],
            "confidence": round(
                float(max(probabilities)) * 100, 2
            ),
            "probabilities": {
                species: round(float(prob) * 100, 2)
                for species, prob in zip(target_names, probabilities)
            },
        }

        return jsonify(result)

    except (TypeError, ValueError) as error:

        return jsonify({
            "error": str(error)
        }), 400


# Run the Flask application
if __name__ == "__main__":

    app.run(debug=True)