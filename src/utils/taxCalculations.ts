export interface TaxInputs {
  annualRevenue: number;
  profitBeforeTax: number;
  annualSalary: number;
  annualDividends: number;
  shareholderCount: string;
}

export interface TaxResults {
  corporationTax: number;
  dividendTax: number;
  employerNI: number;
  totalAnnualTax: number;
  effectiveRate: number;
}

export interface UAEResults {
  profitShifted: number;
  newUKTax: number;
  annualSavings: number;
  newEffectiveRate: number;
}

// UK Tax Rates
const CORPORATION_TAX_RATE = 0.25;
const DIVIDEND_TAX_RATE = 0.3935; // Higher rate dividend tax
const EMPLOYER_NI_RATE = 0.138;
const UAE_PROFIT_SHIFT_RATE = 0.60; // 60% profit can be shifted

export function calculateUKTaxes(inputs: TaxInputs): TaxResults {
  const { profitBeforeTax, annualSalary, annualDividends } = inputs;

  const corporationTax = profitBeforeTax * CORPORATION_TAX_RATE;
  const dividendTax = annualDividends * DIVIDEND_TAX_RATE;
  const employerNI = annualSalary * EMPLOYER_NI_RATE;

  const totalAnnualTax = corporationTax + dividendTax + employerNI;
  const effectiveRate = profitBeforeTax > 0 ? (totalAnnualTax / profitBeforeTax) * 100 : 0;

  return {
    corporationTax,
    dividendTax,
    employerNI,
    totalAnnualTax,
    effectiveRate,
  };
}

export function calculateUAEStructure(inputs: TaxInputs, currentTax: TaxResults): UAEResults {
  const { profitBeforeTax, annualSalary, annualDividends } = inputs;

  // With UAE structure, 60% of profit is shifted offshore
  const profitShifted = profitBeforeTax * UAE_PROFIT_SHIFT_RATE;
  const remainingUKProfit = profitBeforeTax - profitShifted;

  // Recalculate UK taxes on remaining profit
  const newCorpTax = remainingUKProfit * CORPORATION_TAX_RATE;

  // Dividends would be reduced proportionally from UK company
  const reducedDividends = annualDividends * (1 - UAE_PROFIT_SHIFT_RATE);
  const newDividendTax = reducedDividends * DIVIDEND_TAX_RATE;

  // Employer NI stays the same (salary from UK company)
  const newEmployerNI = annualSalary * EMPLOYER_NI_RATE;

  const newUKTax = newCorpTax + newDividendTax + newEmployerNI;
  const annualSavings = currentTax.totalAnnualTax - newUKTax;
  const newEffectiveRate = profitBeforeTax > 0 ? (newUKTax / profitBeforeTax) * 100 : 0;

  return {
    profitShifted,
    newUKTax,
    annualSavings,
    newEffectiveRate,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function parseCurrencyInput(value: string): number {
  // Remove currency symbols, commas, and spaces
  const cleaned = value.replace(/[£,\s]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}
