import type { HistoryEntry } from '../types';

interface StatsPanelProps {
  history: HistoryEntry[];
}

export function StatsPanel({ history }: StatsPanelProps) {
  const totalPredictions = history.length;
  const churnCount = history.filter((h) => h.prediction === 'Churn').length;
  const noChurnCount = totalPredictions - churnCount;
  const avgConfidence =
    totalPredictions > 0
      ? history.reduce((sum, h) => sum + h.churn_probability, 0) / totalPredictions
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Stats</h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
            Model
          </p>
          <p className="text-sm font-medium text-slate-900">XGBoost</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
            Predictions
          </p>
          <p className="text-sm font-medium text-slate-900 tabular-nums">
            {totalPredictions}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
            Churn
          </p>
          <p className="text-sm font-medium text-slate-900 tabular-nums">
            {churnCount}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
            Avg Confidence
          </p>
          <p className="text-sm font-medium text-slate-900 tabular-nums">
            {avgConfidence.toFixed(1)}%
          </p>
        </div>
      </div>

      {totalPredictions > 0 && (
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-2">
            Class Distribution
          </p>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">Churn</span>
                <span className="tabular-nums">
                  {totalPredictions > 0
                    ? ((churnCount / totalPredictions) * 100).toFixed(0)
                    : 0}
                  %
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-600 rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      totalPredictions > 0
                        ? (churnCount / totalPredictions) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">No Churn</span>
                <span className="tabular-nums">
                  {totalPredictions > 0
                    ? ((noChurnCount / totalPredictions) * 100).toFixed(0)
                    : 0}
                  %
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-slate-400 rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      totalPredictions > 0
                        ? (noChurnCount / totalPredictions) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}