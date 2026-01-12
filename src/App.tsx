import { useState, useMemo } from 'react';
import { CurrencyInput } from './components/CurrencyInput';
import { ShareholderSelect } from './components/ShareholderSelect';
import { TaxResultCard } from './components/TaxResultCard';
import { UAEComparison } from './components/UAEComparison';
import { EmailCapture } from './components/EmailCapture';
import type { TaxInputs } from './utils/taxCalculations';
import { calculateUKTaxes, calculateUAEStructure } from './utils/taxCalculations';
import './index.css';

function App() {
  const [inputs, setInputs] = useState<TaxInputs>({
    annualRevenue: 1000000,
    profitBeforeTax: 400000,
    annualSalary: 50000,
    annualDividends: 150000,
    shareholderCount: '1',
  });

  const updateInput = <K extends keyof TaxInputs>(key: K, value: TaxInputs[K]) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const ukTaxResults = useMemo(() => calculateUKTaxes(inputs), [inputs]);
  const uaeResults = useMemo(
    () => calculateUAEStructure(inputs, ukTaxResults),
    [inputs, ukTaxResults]
  );

  const handleEmailSubmit = (email: string) => {
    console.log('Lead captured:', email, { inputs, ukTaxResults, uaeResults });
    // Here you would integrate with your email service (e.g., ConvertKit, Mailchimp)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">
            UK Founder Tax Calculator
          </h1>
          <p className="text-sm text-gray-500">
            See how much profit "leaks" to HMRC through Corp Tax + Dividend Tax
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Inputs */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 h-fit">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">Your Company Details</h2>
                <p className="text-sm text-gray-500">Enter your figures below</p>
              </div>
            </div>

            <CurrencyInput
              label="Annual Company Revenue"
              value={inputs.annualRevenue}
              onChange={(v) => updateInput('annualRevenue', v)}
            />

            <CurrencyInput
              label="Annual Profit Before Tax"
              value={inputs.profitBeforeTax}
              onChange={(v) => updateInput('profitBeforeTax', v)}
            />

            <CurrencyInput
              label="Your Annual Salary"
              value={inputs.annualSalary}
              onChange={(v) => updateInput('annualSalary', v)}
            />

            <CurrencyInput
              label="Your Annual Dividends"
              value={inputs.annualDividends}
              onChange={(v) => updateInput('annualDividends', v)}
            />

            <ShareholderSelect
              value={inputs.shareholderCount}
              onChange={(v) => updateInput('shareholderCount', v)}
            />
          </div>

          {/* Right Side - Results */}
          <div className="space-y-6">
            {/* Current Tax Bill Section */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-800">Your Current Tax Bill</h2>
                  <p className="text-sm text-gray-500">Based on UK tax rates</p>
                </div>
              </div>

              <div className="space-y-3">
                <TaxResultCard
                  label="Corporation Tax"
                  value={ukTaxResults.corporationTax}
                  rate="25% of profit"
                />
                <TaxResultCard
                  label="Dividend Tax"
                  value={ukTaxResults.dividendTax}
                  rate="39.35% higher rate"
                />
                <TaxResultCard
                  label="Employer National Insurance"
                  value={ukTaxResults.employerNI}
                  rate="13.8% of salary"
                />

                <div className="border-t border-gray-200 my-4" />

                <TaxResultCard
                  label="Total Annual Tax"
                  value={ukTaxResults.totalAnnualTax}
                  isTotal
                />

                <div className="flex justify-between items-center py-3 px-4 bg-amber-50 rounded-lg border border-amber-200">
                  <span className="font-medium text-amber-800">Effective Tax Rate</span>
                  <span className="text-2xl font-bold text-amber-600">
                    {ukTaxResults.effectiveRate.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            {/* UAE Structure Section */}
            <UAEComparison results={uaeResults} />

            {/* Email Capture */}
            <EmailCapture savings={uaeResults.annualSavings} onSubmit={handleEmailSubmit} />
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400 max-w-2xl mx-auto">
            This calculator provides estimates for educational purposes only. Actual tax savings
            depend on your specific circumstances. Consult with a qualified tax professional
            before making any decisions. Tax rates used: Corporation Tax 25%, Dividend Tax
            39.35% (higher rate), Employer NI 13.8%.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center">
          <p className="text-sm text-gray-500">
            Corp Tax + Dividend Leakage Calculator | UK Founder Edition
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
