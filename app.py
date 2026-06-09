import streamlit as st
import joblib
import pandas as pd
from pathlib import Path

# Paths
BASE_DIR = Path(__file__).resolve().parent
MODELS_DIR = BASE_DIR / "models"

# Load model + scaler
model = joblib.load(MODELS_DIR / "churn_model.pkl")
scaler = joblib.load(MODELS_DIR / "scaler.pkl")


def get_risk_level(probability):
    if probability >= 0.70:
        return "High"
    elif probability >= 0.40:
        return "Medium"
    return "Low"


def predict(customer_data):
    df = pd.DataFrame([customer_data])
    scaled_df = pd.DataFrame(scaler.transform(df), columns=df.columns)
    prediction = model.predict(scaled_df)[0]
    probability = float(model.predict_proba(scaled_df)[0][1])
    return prediction, probability


# Encoding mappings
GENDER_MAP = {"Male": 0, "Female": 1}
YES_NO_MAP = {"No": 0, "Yes": 1}
SENIOR_MAP = {"No": 0, "Yes": 1}
PARTNER_MAP = {"No": 0, "Yes": 1}
DEPENDENTS_MAP = {"No": 0, "Yes": 1}
PHONE_MAP = {"No": 0, "Yes": 1}
MULTILINES_MAP = {"No": 0, "Yes": 1, "No phone service": 2}
INTERNET_MAP = {"DSL": 0, "Fiber optic": 1, "No": 2}
SECURITY_MAP = {"No": 0, "Yes": 1, "No internet service": 2}
BACKUP_MAP = {"No": 0, "Yes": 1, "No internet service": 2}
PROTECTION_MAP = {"No": 0, "Yes": 1, "No internet service": 2}
SUPPORT_MAP = {"No": 0, "Yes": 1, "No internet service": 2}
STREAMING_TV_MAP = {"No": 0, "Yes": 1, "No internet service": 2}
STREAMING_MOVIES_MAP = {"No": 0, "Yes": 1, "No internet service": 2}
CONTRACT_MAP = {"Month-to-month": 0, "One year": 1, "Two year": 2}
PAPERLESS_MAP = {"No": 0, "Yes": 1}
PAYMENT_MAP = {"Electronic check": 0, "Mailed check": 1, "Bank transfer (automatic)": 2, "Credit card (automatic)": 3}


st.set_page_config(page_title="Customer Churn Predictor", page_icon="📊", layout="wide")

st.title("📊 Customer Churn Predictor")
st.markdown("Predict whether a customer will churn based on their profile.")

col1, col2 = st.columns([2, 1])

with col1:
    st.header("Customer Information")

    c1, c2 = st.columns(2)
    with c1:
        gender = st.selectbox("Gender", ["Male", "Female"])
        senior = st.selectbox("Senior Citizen", ["No", "Yes"])
        partner = st.selectbox("Has Partner", ["No", "Yes"])
        dependents = st.selectbox("Has Dependents", ["No", "Yes"])
        tenure = st.number_input("Tenure (months)", min_value=0, max_value=72, value=12)

    with c2:
        phone_service = st.selectbox("Phone Service", ["No", "Yes"])
        multiple_lines = st.selectbox("Multiple Lines", ["No", "Yes", "No phone service"])
        internet = st.selectbox("Internet Service", ["DSL", "Fiber optic", "No"])

    st.divider()

    c3, c4 = st.columns(2)
    with c3:
        online_security = st.selectbox("Online Security", ["No", "Yes", "No internet service"])
        online_backup = st.selectbox("Online Backup", ["No", "Yes", "No internet service"])
        device_protection = st.selectbox("Device Protection", ["No", "Yes", "No internet service"])
        tech_support = st.selectbox("Tech Support", ["No", "Yes", "No internet service"])

    with c4:
        streaming_tv = st.selectbox("Streaming TV", ["No", "Yes", "No internet service"])
        streaming_movies = st.selectbox("Streaming Movies", ["No", "Yes", "No internet service"])
        contract = st.selectbox("Contract Type", ["Month-to-month", "One year", "Two year"])
        paperless = st.selectbox("Paperless Billing", ["No", "Yes"])

    st.divider()

    c5, c6 = st.columns(2)
    with c5:
        payment_method = st.selectbox("Payment Method", ["Electronic check", "Mailed check", "Bank transfer (automatic)", "Credit card (automatic)"])
        monthly_charges = st.number_input("Monthly Charges ($)", min_value=0.0, value=70.0)

    with c6:
        total_charges = st.number_input("Total Charges ($)", min_value=0.0, value=700.0)
        clv = st.number_input("Customer Lifetime Value ($)", min_value=0.0, value=1500.0)

    avg_spend = monthly_charges / max(tenure, 1) * 12 if tenure > 0 else monthly_charges
    st.caption(f"Avg Monthly Spend: ${avg_spend:.2f} (calculated)")

    predict_btn = st.button("Predict Churn", type="primary", use_container_width=True)

with col2:
    st.header("Result")

    if predict_btn:
        customer_data = {
            "gender": GENDER_MAP[gender],
            "SeniorCitizen": SENIOR_MAP[senior],
            "Partner": PARTNER_MAP[partner],
            "Dependents": DEPENDENTS_MAP[dependents],
            "tenure": tenure,
            "PhoneService": PHONE_MAP[phone_service],
            "MultipleLines": MULTILINES_MAP[multiple_lines],
            "InternetService": INTERNET_MAP[internet],
            "OnlineSecurity": SECURITY_MAP[online_security],
            "OnlineBackup": BACKUP_MAP[online_backup],
            "DeviceProtection": PROTECTION_MAP[device_protection],
            "TechSupport": SUPPORT_MAP[tech_support],
            "StreamingTV": STREAMING_TV_MAP[streaming_tv],
            "StreamingMovies": STREAMING_MOVIES_MAP[streaming_movies],
            "Contract": CONTRACT_MAP[contract],
            "PaperlessBilling": PAPERLESS_MAP[paperless],
            "PaymentMethod": PAYMENT_MAP[payment_method],
            "MonthlyCharges": monthly_charges,
            "TotalCharges": total_charges,
            "CLV": clv,
            "AvgSpend": avg_spend,
        }

        prediction, probability = predict(customer_data)

        st.markdown("### Prediction")
        if prediction == 1:
            st.error(f"**CHURN** ({probability*100:.1f}%)")
        else:
            st.success(f"**NO CHURN** ({(1-probability)*100:.1f}%)")

        risk = get_risk_level(probability)
        colors = {"High": "red", "Medium": "orange", "Low": "green"}
        st.markdown(f"**Risk Level:** :{colors[risk]}[{risk}]")

        prob_bar = probability
        st.progress(prob_bar)
        st.caption(f"Churn probability: {probability*100:.1f}%")
    else:
        st.info("Enter customer data and click Predict to see results.")

st.divider()
st.caption("Model: XGBoost | Risk thresholds: High ≥70%, Medium 40-70%, Low <40%")