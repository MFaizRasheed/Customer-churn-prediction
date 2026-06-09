# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Customer churn prediction API using FastAPI + XGBoost with React frontend.

## Running the Project

```bash
# Terminal 1: Start backend
uvicorn backend.app.main:app --reload

# Terminal 2: Start frontend
cd frontend && npm run dev
```

Backend: http://localhost:8000
Frontend: http://localhost:5173

## Architecture

```
Dataset/
  Telco-Customer-Churn.csv   # Training data
  data_dictionary.md         # Feature descriptions
models/
  churn_model.pkl           # Trained XGBoost model
  scaler.pkl                 # StandardScaler for preprocessing
backend/
  app/
    main.py         # FastAPI app with /predict, /predict-csv, /health
    predictor.py    # Core prediction logic
    model_loader.py # Loads model + scaler at startup
    schemas.py      # Pydantic request/response models
    config.py       # Path configuration
frontend/
  src/
    App.tsx         # Main app component
    api.ts          # API client (checkHealth, predictCustomer)
    types.ts        # TypeScript interfaces
    components/
      HealthBadge.tsx      # API status indicator
      PredictionForm.tsx   # Customer input form
      PredictionResult.tsx # Prediction output display
      PredictionHistory.tsx # Session history (max 20)
      StatsPanel.tsx       # Statistics sidebar
frontend/           # Vite + React + TypeScript + Tailwind
Notebooks/
  churn_eda*.ipynb  # EDA and model training
```

## API Endpoints

- `GET /health` - Health check
- `POST /predict` - Single customer prediction (requires CustomerData schema)
- `POST /predict-csv` - Batch prediction from CSV file

## Data Schema

CustomerData expects: gender, SeniorCitizen, Partner, Dependents, tenure, PhoneService, MultipleLines, InternetService, OnlineSecurity, OnlineBackup, DeviceProtection, TechSupport, StreamingTV, StreamingMovies, Contract, PaperlessBilling, PaymentMethod, MonthlyCharges, TotalCharges, CLV, AvgSpend

All features are pre-encoded (integer values). See `Dataset/data_dictionary.md`.

## Model Details

Pre-trained XGBoost classifier. Risk levels: High (≥70%), Medium (40-70%), Low (<40%).

## Design System

See DESIGN.md for full UI/UX guidelines. Frontend uses:
- Tailwind CSS with indigo brand colors
- Indigo/slate palette for action/structure
- Semantic status colors: emerald (online), amber (checking), rose (offline/error)