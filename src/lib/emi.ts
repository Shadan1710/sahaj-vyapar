export interface RepaymentRow {
  month: number
  opening: number
  emi: number
  principal: number
  interest: number
  closing: number
  moratorium: boolean
}

export function calculateEMI(principal: number, annualRate: number, tenureMonths: number): number {
  if (principal <= 0 || tenureMonths <= 0) return 0
  const monthlyRate = annualRate / 12 / 100
  if (monthlyRate === 0) return principal / tenureMonths
  const factor = Math.pow(1 + monthlyRate, tenureMonths)
  return (principal * monthlyRate * factor) / (factor - 1)
}

export function buildSchedule(principal: number, annualRate: number, tenureMonths: number, moratoriumMonths = 0): RepaymentRow[] {
  if (principal <= 0 || tenureMonths <= 0) return []
  const emi = calculateEMI(principal, annualRate, tenureMonths)
  const monthlyRate = annualRate / 12 / 100
  let balance = principal
  const rows: RepaymentRow[] = []
  for (let month = 1; month <= tenureMonths + moratoriumMonths; month += 1) {
    const opening = balance
    const interest = opening * monthlyRate
    const moratorium = month <= moratoriumMonths
    const payment = moratorium ? 0 : emi
    const principalPaid = moratorium ? 0 : Math.min(opening, Math.max(0, payment - interest))
    balance = Math.max(0, opening - principalPaid)
    rows.push({ month, opening, emi: payment, principal: principalPaid, interest, closing: balance, moratorium })
  }
  return rows
}

export function calculateFinance(principal: number, annualRate: number, tenureMonths: number, moratoriumMonths = 0) {
  const emi = calculateEMI(principal, annualRate, tenureMonths)
  const totalPayable = emi * tenureMonths
  return { emi, totalPayable, totalInterest: Math.max(0, totalPayable - principal), schedule: buildSchedule(principal, annualRate, tenureMonths, moratoriumMonths) }
}
