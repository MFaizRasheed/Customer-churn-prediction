import joblib

from .config import MODEL_PATH, SCALER_PATH

model = joblib.load(MODEL_PATH)

try:
    scaler = joblib.load(SCALER_PATH)
except Exception:
    scaler = None
