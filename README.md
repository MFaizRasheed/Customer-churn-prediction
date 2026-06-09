# Customer Churn Prediction

XGBoost-based customer churn prediction with FastAPI backend and React frontend.

## Quick Start

```bash
# Terminal 1: Start backend
uvicorn backend.app.main:app --reload

# Terminal 2: Start frontend
cd frontend && npm run dev
```

Open http://localhost:5173

## API

- `GET /health` - Health check
- `POST /predict` - Single prediction
- `POST /predict-csv` - Batch CSV prediction

## Tech Stack

- Backend: FastAPI, XGBoost, scikit-learn
- Frontend: React, TypeScript, Vite, Tailwind CSS

## Features

- Real-time churn prediction with risk levels (High/Medium/Low)
- Probability bars showing confidence per class
- Session history (last 20 predictions)
- Stats panel with model info and distribution
- API health monitoring