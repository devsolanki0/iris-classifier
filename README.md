# Iris Classifier — Scikit-Learn + Flask + React

A full-stack machine learning web application that classifies **Iris** flower species (*Iris setosa*, *Iris versicolor*, and *Iris virginica*) using a scikit-learn `RandomForestClassifier`, served via a **Flask** REST API and paired with a minimalist **React (Vite)** interface.

## What This Project Does

- **Model Training ([train_model.py](train_model.py))**: Loads scikit-learn's `load_iris()` dataset, trains a `RandomForestClassifier(random_state=42)` on the four floral measurements (`sepal length (cm)`, `sepal width (cm)`, `petal length (cm)`, `petal width (cm)`), and saves the model and metadata to `model.pkl`.
- **Prediction API ([app.py](app.py))**: Exposes endpoints to inspect model metadata and predict the Iris species along with confidence and per-class probabilities.
- **React Frontend ([frontend/](frontend/))**:
  - Interactive sliders and numeric inputs bounded to the Iris dataset ranges.
  - One-click sample presets (**Setosa**, **Versicolor**, **Virginica**, and **Random**).
  - Real-time **Live prediction** toggle plus a manual **Classify** button.
  - Dynamic SVG Iris illustration that scales sepal and petal proportions from your inputs.
  - Per-species probability bars and model feature importance weights.

## Project Structure

```text
ml-deployment/
├── app.py               # Flask prediction & metadata API
├── train_model.py       # Trains and exports the Random Forest model
├── model.pkl            # Saved model, feature names, and target names
├── requirements.txt     # Python dependencies
├── README.md            # Project documentation
└── frontend/            # React + Vite frontend
    ├── index.html
    ├── package.json
    ├── vite.config.js   # Proxies /api -> http://127.0.0.1:5000
    └── src/
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── main.jsx
        ├── constants/
        │   └── iris.js
        └── components/
            ├── FeatureSlider.jsx
            ├── IrisIllustration.jsx
            └── ResultPanel.jsx
```

## Prerequisites

- **Python** 3.10+ (tested on Python 3.13)
- **Node.js** 18+ and **npm** (tested on Node v20.18.0)

## How to Run

### 1. Install Python Dependencies

From the project root (`ml-deployment/`):

```powershell
pip install -r requirements.txt
```

*(Optional)* Re-generate `model.pkl` from scratch:

```powershell
python train_model.py
```

### 2. Start the Flask Backend

From the project root:

```powershell
python app.py
```

The API starts on `http://127.0.0.1:5000`.

### 3. Start the React Frontend

Open a second terminal, navigate to `frontend/`, install packages (first time only), and start Vite:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed in the terminal (default `http://localhost:5173`). Vite automatically proxies `/api/*` requests to `http://127.0.0.1:5000`.

### Production Build (Frontend)

```powershell
cd frontend
npm run build
```

## API Reference

- **`GET /`** — Health check returning `{"message": "ML Prediction API is running!"}`.
- **`GET /metadata`** — Returns `model_type`, `feature_names`, `target_names`, and `feature_importance`.
- **`POST /predict`** — Predicts the Iris species from JSON measurements:

  **Request:**
  ```json
  {
    "sepal length (cm)": 5.1,
    "sepal width (cm)": 3.5,
    "petal length (cm)": 1.4,
    "petal width (cm)": 0.2
  }
  ```

  **Response:**
  ```json
  {
    "predicted_species": "setosa",
    "confidence": 100.0,
    "probabilities": {
      "setosa": 100.0,
      "versicolor": 0.0,
      "virginica": 0.0
    }
  }
  ```
