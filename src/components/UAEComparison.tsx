import type { UAEResults } from '../utils/taxCalculations';
import { formatCurrency } from '../utils/taxCalculations';

interface UAEComparisonProps {
  results: UAEResults;
}

export function UAEComparison({ results }: UAEComparisonProps) {
  return (
    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-emerald-800">With UAE Structure</h3>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between items-center py-2 px-3 bg-white/60 rounded-lg">
          <span className="text-sm text-gray-600">Profit Shifted (60%)</span>
          <span className="font-semibold text-gray-800">{formatCurrency(results.profitShifted)}</span>
        </div>

        <div className="flex justify-between items-center py-2 px-3 bg-white/60 rounded-lg">
          <span className="text-sm text-gray-600">New UK Tax</span>
          <span className="font-semibold text-gray-800">{formatCurrency(results.newUKTax)}</span>
        </div>

        <div className="flex justify-between items-center py-2 px-3 bg-white/60 rounded-lg">
          <span className="text-sm text-gray-600">New Effective Rate</span>
          <span className="font-semibold text-gray-800">{results.newEffectiveRate.toFixed(1)}%</span>
        </div>
      </div>

      <div className="bg-emerald-600 rounded-xl p-4 text-center">
        <p className="text-emerald-100 text-sm mb-1">Annual Savings</p>
        <p className="text-3xl font-bold text-white animate-pulse">
          {formatCurrency(results.annualSavings)}
        </p>
        <p className="text-emerald-200 text-xs mt-1">per year with UAE structure</p>
      </div>
    </div>
  );
}
