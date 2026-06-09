import pandas as pd

from backend.app.model_loader import model, scaler


def get_risk_level(probability):
    if probability >= 0.70:
        return "High"
    elif probability >= 0.40:
        return "Medium"
    else:
        return "Low"


def predict_customer(customer_data):
    try:
        df = pd.DataFrame([customer_data])

        if scaler is not None:
            X = scaler.transform(df)
        else:
            X = df

        prediction = model.predict(X)[0]

        probability = float(model.predict_proba(X)[0][1])

        return {
            "prediction": "Churn" if prediction == 1 else "No Churn",
            "churn_probability": round(probability * 100, 2),
            "risk_level": get_risk_level(probability),
        }

    except Exception as e:
        return {
            "prediction": "Error",
            "churn_probability": 0.0,
            "risk_level": "Unknown",
            "error": str(e),
        }


def predict_csv(df):
    if scaler is not None:
        X = scaler.transform(df)
    else:
        X = df

    predictions = model.predict(X)

    probabilities = model.predict_proba(X)[:, 1]

    result_df = df.copy()

    result_df["Prediction"] = ["Churn" if p == 1 else "No Churn" for p in predictions]

    result_df["Churn_Probability_%"] = (probabilities * 100).round(2)

    result_df["Risk_Level"] = [get_risk_level(prob) for prob in probabilities]

    return result_df
