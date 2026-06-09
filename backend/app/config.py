from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent

MODELS_DIR = BASE_DIR / "models"

MODEL_PATH = MODELS_DIR / "churn_model.pkl"
SCALER_PATH = MODELS_DIR / "scaler.pkl"
