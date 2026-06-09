from fastapi import FastAPI
from fastapi import UploadFile, File
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import tempfile

from .predictor import predict_csv
from .schemas import CustomerData
from .schemas import PredictionResponse
from .predictor import predict_customer

app = FastAPI(
    title="Customer Churn Prediction API",
    description="Predict whether a customer is likely to churn.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post(
    "/predict", response_model=PredictionResponse, summary="Predict Customer Churn"
)
def predict(customer: CustomerData):
    return predict_customer(customer.model_dump())


@app.post("/predict-csv")
async def predict_csv_file(file: UploadFile = File(...)):
    try:
        # Read uploaded csv
        df = pd.read_csv(file.file)

        result_df = predict_csv(df)

        # Save temporary result
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".csv")

        result_df.to_csv(temp_file.name, index=False)

        return FileResponse(
            temp_file.name, filename="predictions.csv", media_type="text/csv"
        )

    except Exception as e:
        return {"error": str(e)}
