export const LOAN_MIN = 10_000;
export const LOAN_MAX = 4_000_000;
export const LOAN_STEP = 5_000;
export const LOAN_DURATIONS = [6, 12, 18, 24, 36] as const;
export const FLAT_ANNUAL_RATE = 0.05;

export function calculateLoan(amount: number, months: number) {
  const totalRepayment = amount * (1 + FLAT_ANNUAL_RATE * (months / 12));
  const monthlyInstallment = totalRepayment / months;
  return { totalRepayment, monthlyInstallment };
}

export function formatETB(amount: number, decimals = 2): string {
  return `ETB ${amount.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })}`;
}