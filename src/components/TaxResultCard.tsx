import { formatCurrency } from '../utils/taxCalculations';

interface TaxResultCardProps {
  label: string;
  value: number;
  rate?: string;
  isTotal?: boolean;
  isHighlighted?: boolean;
}

export function TaxResultCard({ label, value, rate, isTotal, isHighlighted }: TaxResultCardProps) {
  return (
    <div
      className={`flex justify-between items-center py-3 px-4 rounded-lg transition-all duration-300 ${
        isTotal
          ? 'bg-red-50 border border-red-200'
          : isHighlighted
          ? 'bg-blue-50 border border-blue-200'
          : 'bg-gray-50'
      }`}
    >
      <div className="flex flex-col">
        <span className={`font-medium ${isTotal ? 'text-red-800' : 'text-gray-700'}`}>
          {label}
        </span>
        {rate && <span className="text-xs text-gray-500">{rate}</span>}
      </div>
      <span
        className={`text-lg font-bold tabular-nums ${
          isTotal ? 'text-red-600' : isHighlighted ? 'text-blue-600' : 'text-gray-900'
        }`}
      >
        {formatCurrency(value)}
      </span>
    </div>
  );
}
