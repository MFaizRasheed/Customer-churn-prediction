import type { PredictionResponse } from '../types';

interface PredictionResultProps {
  result: PredictionResponse | null;
  loading: boolean;
  error: string | null;
}

export function PredictionResult({ result, loading, error }: PredictionResultProps) {
  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">Prediction</h2>
        <p className="text-rose-600">{error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">Prediction</h2>
        <p className="text-slate-500">Predicting...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">Prediction</h2>
        <p className="text-slate-500">Submit customer data to see prediction</p>
      </div>
    );
  }

  const riskColors = {
    High: 'bg-rose-500',
    Medium: 'bg-amber-400',
    Low: 'bg-emerald-500',
  };

  const churnProb = result.churn_probability;
  const noChurnProb = 100 - churnProb;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Prediction</h2>

      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
            Predicted
          </p>
          <p className={`text-4xl font-semibold ${result.prediction === 'Churn' ? 'text-brand-600' : 'text-emerald-600'}`}>
            {result.prediction}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
            Confidence
          </p>
          <p className="text-3xl font-semibold text-slate-900 tabular-nums">
            {churnProb}%
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-600">Churn</span>
            <span className="tabular-nums">{churnProb.toFixed(1)}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-600 rounded-full transition-all duration-500"
              style={{ width: `${churnProb}%` }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-600">No Churn</span>
            <span className="tabular-nums">{noChurnProb.toFixed(1)}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-slate-400 rounded-full transition-all duration-500"
              style={{ width: `${noChurnProb}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500 mr-2">
          Risk Level
        </span>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium text-white ${riskColors[result.risk_level as keyof typeof riskColors]}`}>
          {result.risk_level}
        </span>
      </div>
    </div>
  );
}