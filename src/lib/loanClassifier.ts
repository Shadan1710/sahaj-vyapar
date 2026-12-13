import type { LoanType } from '../types'

export const SCHEME_MARGIN_RATE = 0.1
export const MAX_LOAN = 5_000_000

export interface LoanClassification {
  projectCost: number
  loanAmount: number
  loanType: LoanType
}

export function classifyLoan(marginCapital: number): LoanClassification {
  const projectCost = Math.max(0, Math.round(marginCapital / SCHEME_MARGIN_RATE))
  const loanAmount = Math.max(0, projectCost - marginCapital)
  let loanType: LoanType = 'Term Loan'
  if (loanAmount <= 140_000) loanType = 'Micro Finance'
  if (loanAmount > MAX_LOAN) loanType = 'Out of scheme range'
  return { projectCost, loanAmount, loanType }
}
