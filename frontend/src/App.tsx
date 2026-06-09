import { useState } from 'react';
import {
  HealthBadge,
  PredictionForm,
  PredictionResult,
  PredictionHistory,
  StatsPanel,
} from './components';
import type { CustomerData, HistoryEntry, PredictionResponse } from './types';
import { predictCustomer } from './api';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const handleSubmit = async (data: CustomerData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await predictCustomer(data);
      setResult(response);

      if (!response.error) {
        const entry: HistoryEntry = {
          id: crypto.randomUUID(),
          timestamp: new Date(),
          prediction: response.prediction,
          churn_probability: response.churn_probability,
          risk_level: response.risk_level,
          inputs: data,
        };
        setHistory((prev) => [entry, ...prev].slice(0, 20));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)' }}>
      <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Customer Churn Prediction
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              XGBoost for predicting customer churn risk
            </p>
          </div>
          <HealthBadge />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PredictionForm onSubmit={handleSubmit} loading={loading} />
              <PredictionResult result={result} loading={loading} error={error} />
            </div>
            <PredictionHistory history={history} onClear={handleClearHistory} />
          </div>

          <div className="lg:col-span-1">
            <StatsPanel history={history} />
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-lg bg-slate-100 px-4 py-2 text-center text-sm text-slate-600">
          API: <code className="text-brand-600">POST /predict</code>
        </div>
      </footer>
    </div>
  );
}

export default App;