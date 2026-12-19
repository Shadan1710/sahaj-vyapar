export type LoanType = "MICRO_FINANCE" | "TERM_LOAN" | "OUT_OF_RANGE";

const MARGIN_RATIO = 0.1;
const AGENCY_SHARE = 0.9;
const MICRO = 140_000;
const TERM_MAX = 5_000_000;

function money(n: number): number {
  return Math.round(n * 100) / 100;
}

export function classifyLoan(marginCapital: number) {
  if (!(marginCapital > 0)) throw new Error("margin must be positive");
  const projectCost = money(marginCapital / MARGIN_RATIO);
  const loanAmount = money(projectCost * AGENCY_SHARE);
  let loanType: LoanType;
  let inRange: boolean;
  if (loanAmount <= MICRO) {
    loanType = "MICRO_FINANCE";
    inRange = true;
  } else if (loanAmount <= TERM_MAX) {
    loanType = "TERM_LOAN";
    inRange = true;
  } else {
    loanType = "OUT_OF_RANGE";
    inRange = false;
  }
  return { marginCapital: money(marginCapital), projectCost, loanAmount, loanType, inRange };
}
