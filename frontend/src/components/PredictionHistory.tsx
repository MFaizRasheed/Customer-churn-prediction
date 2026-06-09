import type { HistoryEntry } from '../types';

interface PredictionHistoryProps {
  history: HistoryEntry[];
  onClear: () => void;
}

export function PredictionHistory({ history, onClear }: PredictionHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">History</h2>
        <p className="text-slate-500 text-sm">No predictions yet</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">History</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-sm text-rose-600 hover:text-rose-700 font-medium"
        >
          Clear
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left py-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                Time
              </th>
              <th className="text-left py-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                Prediction
              </th>
              <th className="text-right py-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                Probability
              </th>
              <th className="text-right py-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                Risk
              </th>
            </tr>
          </thead>
          <tbody>
            {history.slice(0, 20).map((entry) => (
              <tr key={entry.id} className="border-b border-slate-50">
                <td className="py-2 text-slate-600 tabular-nums">
                  {entry.timestamp.toLocaleTimeString()}
                </td>
                <td className="py-2">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                      entry.prediction === 'Churn'
                        ? 'bg-brand-50 text-brand-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {entry.prediction}
                  </span>
                </td>
                <td className="py-2 text-right text-slate-900 tabular-nums">
                  {entry.churn_probability}%
                </td>
                <td className="py-2 text-right">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded text-xs font-medium text-white ${
                      entry.risk_level === 'High'
                        ? 'bg-rose-500'
                        : entry.risk_level === 'Medium'
                        ? 'bg-amber-400'
                        : 'bg-emerald-500'
                    }`}
                  >
                    {entry.risk_level}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}