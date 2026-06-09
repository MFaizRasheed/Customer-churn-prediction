import { useState } from 'react';
import type { CustomerData } from '../types';

interface PredictionFormProps {
  onSubmit: (data: CustomerData) => void;
  loading: boolean;
}

// Encoding must match backend model (trained with Streamlit app's encoding)
const defaultData: CustomerData = {
  gender: 0, // Male=0, Female=1
  SeniorCitizen: 0,
  Partner: 0,
  Dependents: 0,
  tenure: 12,
  PhoneService: 1,
  MultipleLines: 0,
  InternetService: 1, // DSL=0, Fiber optic=1, No=2
  OnlineSecurity: 1,
  OnlineBackup: 0,
  DeviceProtection: 1,
  TechSupport: 0,
  StreamingTV: 0,
  StreamingMovies: 0,
  Contract: 0,
  PaperlessBilling: 1,
  PaymentMethod: 2,
  MonthlyCharges: 70,
  TotalCharges: 840,
  CLV: 840,
  AvgSpend: 70,
};

interface SelectFieldProps {
  label: string;
  name: keyof CustomerData;
  value: number;
  onChange: (name: keyof CustomerData, value: number) => void;
  options: { value: number; label: string }[];
}

function SelectField({ label, name, value, onChange, options }: SelectFieldProps) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(name, Number(e.target.value))}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface NumberFieldProps {
  label: string;
  name: keyof CustomerData;
  value: number;
  onChange: (name: keyof CustomerData, value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

function NumberField({ label, name, value, onChange, min = 0, max, step = 1 }: NumberFieldProps) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wide text-slate-500 mb-1">
        {label}
      </label>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(name, Number(e.target.value))}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none tabular-nums"
      />
    </div>
  );
}

export function PredictionForm({ onSubmit, loading }: PredictionFormProps) {
  const [data, setData] = useState<CustomerData>(defaultData);

  const handleChange = (name: keyof CustomerData, value: number) => {
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(data);
  };

  const handleRandomize = () => {
    // Encoding: gender(Male=0,Female=1), InternetService(DSL=0,Fiber=1,No=2)
    const randomData: CustomerData = {
      gender: Math.random() > 0.5 ? 0 : 1,
      SeniorCitizen: Math.random() > 0.8 ? 1 : 0,
      Partner: Math.random() > 0.5 ? 1 : 0,
      Dependents: Math.random() > 0.6 ? 1 : 0,
      tenure: Math.floor(Math.random() * 72),
      PhoneService: Math.random() > 0.2 ? 1 : 0,
      MultipleLines: Math.random() > 0.5 ? 1 : 0,
      InternetService: Math.floor(Math.random() * 3), // 0=DSL, 1=Fiber, 2=No
      OnlineSecurity: Math.floor(Math.random() * 3),
      OnlineBackup: Math.floor(Math.random() * 3),
      DeviceProtection: Math.floor(Math.random() * 3),
      TechSupport: Math.floor(Math.random() * 3),
      StreamingTV: Math.floor(Math.random() * 3),
      StreamingMovies: Math.floor(Math.random() * 3),
      Contract: Math.floor(Math.random() * 3),
      PaperlessBilling: Math.random() > 0.4 ? 1 : 0,
      PaymentMethod: Math.floor(Math.random() * 4),
      MonthlyCharges: Math.floor(Math.random() * 100) + 20,
      TotalCharges: Math.floor(Math.random() * 8000),
      CLV: Math.floor(Math.random() * 8000),
      AvgSpend: Math.floor(Math.random() * 100) + 20,
    };
    setData(randomData);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Customer Data</h2>
        <button
          type="button"
          onClick={handleRandomize}
          className="text-sm text-brand-600 hover:text-brand-700 font-medium"
        >
          Randomize
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <SelectField
            label="Gender"
            name="gender"
            value={data.gender}
            onChange={handleChange}
            options={[
              { value: 0, label: 'Male' },
              { value: 1, label: 'Female' },
            ]}
          />
          <SelectField
            label="Senior Citizen"
            name="SeniorCitizen"
            value={data.SeniorCitizen}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
            ]}
          />
          <SelectField
            label="Partner"
            name="Partner"
            value={data.Partner}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
            ]}
          />
          <SelectField
            label="Dependents"
            name="Dependents"
            value={data.Dependents}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
            ]}
          />
        </div>

        <NumberField
          label="Tenure (months)"
          name="tenure"
          value={data.tenure}
          onChange={handleChange}
          min={0}
          max={72}
        />

        <div className="grid grid-cols-2 gap-4">
          <SelectField
            label="Phone Service"
            name="PhoneService"
            value={data.PhoneService}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
            ]}
          />
          <SelectField
            label="Multiple Lines"
            name="MultipleLines"
            value={data.MultipleLines}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
              { value: 2, label: 'No phone' },
            ]}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <SelectField
            label="Internet"
            name="InternetService"
            value={data.InternetService}
            onChange={handleChange}
            options={[
              { value: 0, label: 'DSL' },
              { value: 1, label: 'Fiber' },
              { value: 2, label: 'No' },
            ]}
          />
          <SelectField
            label="Online Security"
            name="OnlineSecurity"
            value={data.OnlineSecurity}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
              { value: 2, label: 'No internet' },
            ]}
          />
          <SelectField
            label="Online Backup"
            name="OnlineBackup"
            value={data.OnlineBackup}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
              { value: 2, label: 'No internet' },
            ]}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <SelectField
            label="Device Protection"
            name="DeviceProtection"
            value={data.DeviceProtection}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
              { value: 2, label: 'No internet' },
            ]}
          />
          <SelectField
            label="Tech Support"
            name="TechSupport"
            value={data.TechSupport}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
              { value: 2, label: 'No internet' },
            ]}
          />
          <SelectField
            label="Streaming TV"
            name="StreamingTV"
            value={data.StreamingTV}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
              { value: 2, label: 'No internet' },
            ]}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <SelectField
            label="Streaming Movies"
            name="StreamingMovies"
            value={data.StreamingMovies}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
              { value: 2, label: 'No internet' },
            ]}
          />
          <SelectField
            label="Contract"
            name="Contract"
            value={data.Contract}
            onChange={handleChange}
            options={[
              { value: 0, label: 'Month-to-month' },
              { value: 1, label: 'One year' },
              { value: 2, label: 'Two year' },
            ]}
          />
          <SelectField
            label="Paperless Billing"
            name="PaperlessBilling"
            value={data.PaperlessBilling}
            onChange={handleChange}
            options={[
              { value: 0, label: 'No' },
              { value: 1, label: 'Yes' },
            ]}
          />
        </div>

        <SelectField
          label="Payment Method"
          name="PaymentMethod"
          value={data.PaymentMethod}
          onChange={handleChange}
          options={[
            { value: 0, label: 'Electronic check' },
            { value: 1, label: 'Mailed check' },
            { value: 2, label: 'Bank transfer' },
            { value: 3, label: 'Credit card' },
          ]}
        />

        <div className="grid grid-cols-2 gap-4">
          <NumberField
            label="Monthly Charges"
            name="MonthlyCharges"
            value={data.MonthlyCharges}
            onChange={handleChange}
            min={0}
            step={0.01}
          />
          <NumberField
            label="Total Charges"
            name="TotalCharges"
            value={data.TotalCharges}
            onChange={handleChange}
            min={0}
            step={0.01}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <NumberField
            label="CLV"
            name="CLV"
            value={data.CLV}
            onChange={handleChange}
            min={0}
            step={0.01}
          />
          <NumberField
            label="Avg Spend"
            name="AvgSpend"
            value={data.AvgSpend}
            onChange={handleChange}
            min={0}
            step={0.01}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-4 py-2.5 px-4 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors duration-200"
        >
          {loading ? 'Predicting...' : 'Run Prediction'}
        </button>
      </form>
    </div>
  );
}