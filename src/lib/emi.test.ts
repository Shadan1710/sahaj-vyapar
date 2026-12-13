import { describe, expect, it } from 'vitest'
import { buildSchedule, calculateEMI, calculateFinance } from './emi'
import { classifyLoan } from './loanClassifier'

describe('loan classification', () => {
  it('classifies a small scheme loan as micro finance', () => {
    expect(classifyLoan(10000).loanType).toBe('Micro Finance')
    expect(classifyLoan(10000).loanAmount).toBe(90000)
  })

  it('flags a loan above the term-loan ceiling', () => {
    expect(classifyLoan(700000).loanType).toBe('Out of scheme range')
  })
})

describe('EMI calculations', () => {
  it('matches the standard EMI formula for a common example', () => {
    expect(Math.round(calculateEMI(100000, 12, 12))).toBe(8885)
  })

  it('returns a zero EMI when the principal is zero', () => {
    expect(calculateEMI(0, 10, 60)).toBe(0)
  })

  it('marks moratorium months and keeps the balance unchanged', () => {
    const schedule = buildSchedule(100000, 10, 12, 2)
    expect(schedule[0].moratorium).toBe(true)
    expect(schedule[1].principal).toBe(0)
    expect(schedule[2].moratorium).toBe(false)
    expect(schedule).toHaveLength(14)
  })

  it('returns a positive total interest for a positive loan', () => {
    const finance = calculateFinance(250000, 10.5, 60, 3)
    expect(finance.emi).toBeGreaterThan(0)
    expect(finance.totalInterest).toBeGreaterThan(0)
  })
})
