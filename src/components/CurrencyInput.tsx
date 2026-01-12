import { useState, useEffect } from 'react';

interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function CurrencyInput({ label, value, onChange, min = 0, max = 10000000 }: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState('');

  useEffect(() => {
    setDisplayValue(formatForDisplay(value));
  }, [value]);

  function formatForDisplay(num: number): string {
    return num.toLocaleString('en-GB');
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    const numValue = parseInt(raw, 10) || 0;
    const clampedValue = Math.min(Math.max(numValue, min), max);
    setDisplayValue(raw);
    onChange(clampedValue);
  }

  function handleBlur() {
    setDisplayValue(formatForDisplay(value));
  }

  return (
    <div className="mb-5">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
          £
        </span>
        <input
          type="text"
          inputMode="numeric"
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          className="w-full pl-8 pr-4 py-3 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white shadow-sm hover:border-gray-400"
        />
      </div>
    </div>
  );
}
