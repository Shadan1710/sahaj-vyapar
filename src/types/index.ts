export type Language = 'en' | 'hi'

export type LoanType = 'Micro Finance' | 'Term Loan' | 'Out of scheme range'

export interface LocationInput {
  state: string
  district: string
  village: string
  label: string
  lat: number
  lng: number
}

export interface Category {
  id: string
  name: string
  nameHi: string
  icon: string
  unit: string
  suggestedPrice: [number, number]
  typicalMargin: number
}

export interface Competitor {
  id: string
  name: string
  type: string
  distance: string
  lat: number
  lng: number
  rating: number
}

export interface MarketData {
  demandLevel: 'High' | 'Medium' | 'Growing'
  population: number
  catchment: number
  competitorCount: number
  competitionDensity: number[]
  competitors: Competitor[]
  insight: string
}

export interface FeasibilityFactor {
  label: string
  score: number
  status: 'positive' | 'watch' | 'risk'
  detail: string
}

export interface Feasibility {
  score: number
  verdict: 'Feasible' | 'Risky' | 'Not recommended'
  factors: FeasibilityFactor[]
  reasons: string[]
}

export interface Swot {
  strengths: string[]
  weaknesses: string[]
  opportunities: string[]
  threats: string[]
}

export interface PricingData {
  product: string
  suggested: [number, number]
  localLow: number
  localHigh: number
  margin: number
}

export interface FinancialPlan {
  marginMoney: number
  projectCost: number
  loanAmount: number
  loanType: LoanType
  interestRate: number
  tenureMonths: number
  moratoriumMonths: number
  emi: number
  totalInterest: number
  totalPayable: number
}

export interface AnalysisInput {
  location: LocationInput
  marginCapital: number
  categoryId: string
}

export interface Analysis extends AnalysisInput {
  id: string
  category: Category
  createdAt: string
  market: MarketData
  feasibility: Feasibility
  swot: Swot
  pricing: PricingData[]
  finance: FinancialPlan
  narrative: {
    summary: string
    summaryHi: string
    nextSteps: string[]
  }
}
