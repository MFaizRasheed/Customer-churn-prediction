export interface CustomerData {
  gender: number;
  SeniorCitizen: number;
  Partner: number;
  Dependents: number;
  tenure: number;
  PhoneService: number;
  MultipleLines: number;
  InternetService: number;
  OnlineSecurity: number;
  OnlineBackup: number;
  DeviceProtection: number;
  TechSupport: number;
  StreamingTV: number;
  StreamingMovies: number;
  Contract: number;
  PaperlessBilling: number;
  PaymentMethod: number;
  MonthlyCharges: number;
  TotalCharges: number;
  CLV: number;
  AvgSpend: number;
}

export interface PredictionResponse {
  prediction: string;
  churn_probability: number;
  risk_level: string;
  error?: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: Date;
  prediction: string;
  churn_probability: number;
  risk_level: string;
  inputs: Partial<CustomerData>;
}