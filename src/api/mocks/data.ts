import { calculateFinance } from '../../lib/emi'
import { classifyLoan } from '../../lib/loanClassifier'
import type { Analysis, Category, LocationInput } from '../../types'

export const categories: Category[] = [
  { id: 'grocery', name: 'Grocery shop', nameHi: 'किराना दुकान', icon: 'shopping-basket', unit: 'monthly basket', suggestedPrice: [120, 650], typicalMargin: 18 },
  { id: 'tailoring', name: 'Tailoring unit', nameHi: 'सिलाई केंद्र', icon: 'scissors', unit: 'stitching order', suggestedPrice: [80, 900], typicalMargin: 42 },
  { id: 'dairy', name: 'Dairy & milk', nameHi: 'दूध और डेयरी', icon: 'milk', unit: 'litre / day', suggestedPrice: [52, 70], typicalMargin: 22 },
  { id: 'poultry', name: 'Poultry farm', nameHi: 'मुर्गी पालन', icon: 'bird', unit: 'batch', suggestedPrice: [110, 185], typicalMargin: 24 },
  { id: 'repair', name: 'Repair shop', nameHi: 'मरम्मत की दुकान', icon: 'wrench', unit: 'service', suggestedPrice: [100, 700], typicalMargin: 55 },
  { id: 'tea', name: 'Tea & snacks', nameHi: 'चाय और नाश्ता', icon: 'coffee', unit: 'plate', suggestedPrice: [15, 90], typicalMargin: 48 },
]

export const locations: LocationInput[] = [
  { state: 'Karnataka', district: 'Bengaluru Rural', village: 'Devanahalli', label: 'Devanahalli, Bengaluru Rural', lat: 13.247, lng: 77.713 },
  { state: 'Maharashtra', district: 'Nashik', village: 'Sinnar', label: 'Sinnar, Nashik', lat: 19.845, lng: 73.999 },
  { state: 'Odisha', district: 'Koraput', village: 'Semiliguda', label: 'Semiliguda, Koraput', lat: 18.682, lng: 82.841 },
]

function makeAnalysis(id: string, input: { location: LocationInput; marginCapital: number; categoryId: string }, score = 82): Analysis {
  const category = categories.find((item) => item.id === input.categoryId) || categories[0]
  const loan = classifyLoan(input.marginCapital)
  const finance = calculateFinance(loan.loanAmount, 10.5, 60, 3)
  return {
    id,
    ...input,
    category,
    createdAt: '2026-12-13T12:00:00.000Z',
    market: {
      demandLevel: score > 70 ? 'High' : score > 50 ? 'Growing' : 'Medium',
      population: score > 70 ? 28400 : 11700,
      catchment: score > 70 ? 8650 : 3100,
      competitorCount: score > 70 ? 7 : 14,
      competitionDensity: score > 70 ? [22, 31, 38, 34, 42, 49, 55, 51, 46, 58, 62, 66] : [32, 41, 58, 54, 68, 72, 78, 76, 69, 81, 86, 88],
      competitors: [
        { id: 'c1', name: 'Lakshmi Stores', type: category.name, distance: '0.8 km', lat: input.location.lat + 0.012, lng: input.location.lng + 0.018, rating: 4.1 },
        { id: 'c2', name: 'Bharat Self Help Group', type: 'Neighbourhood seller', distance: '1.4 km', lat: input.location.lat - 0.01, lng: input.location.lng + 0.008, rating: 4.4 },
        { id: 'c3', name: 'Main Road Market', type: 'Weekly market', distance: '2.1 km', lat: input.location.lat + 0.004, lng: input.location.lng - 0.02, rating: 4.0 },
      ],
      insight: score > 70 ? 'Families travel to the main road for weekly purchases. A nearby, reliable option has room to grow.' : 'Competition is dense around the main road. A differentiated offer and lean start are important.',
    },
    feasibility: {
      score,
      verdict: score > 70 ? 'Feasible' : score > 50 ? 'Risky' : 'Not recommended',
      factors: [
        { label: 'Local demand', score: score > 70 ? 88 : 48, status: score > 70 ? 'positive' : 'risk', detail: score > 70 ? 'Growing household demand in the 3 km catchment.' : 'Demand exists but is seasonal and price-sensitive.' },
        { label: 'Competition', score: score > 70 ? 76 : 36, status: score > 70 ? 'positive' : 'risk', detail: score > 70 ? 'Competitors are present but not over-concentrated.' : 'Several similar sellers already serve the busiest lane.' },
        { label: 'Capital fit', score: 82, status: 'positive', detail: 'The contribution supports a lean first phase.' },
        { label: 'Execution effort', score: 68, status: 'watch', detail: 'Plan for supplier relationships and daily stock discipline.' },
      ],
      reasons: score > 70 ? ['Strong local demand for repeat purchases', 'Loan size fits the scheme range', 'Clear opportunity within walking distance'] : ['Pricing pressure from established sellers', 'Demand may be seasonal', 'Start with a smaller inventory and test weekly'],
    },
    swot: {
      strengths: ['Repeat local demand', 'Low travel time for customers', 'Can start with family support'],
      weaknesses: ['Limited storage at first', 'Supplier prices can change weekly', 'Owner must be present daily'],
      opportunities: ['Home delivery by phone', 'Women-led self-help group sourcing', 'Add UPI and monthly bundles'],
      threats: ['Main road discounting', 'Monsoon access disruptions', 'Credit sales affecting cash flow'],
    },
    pricing: [
      { product: category.name === 'Tea & snacks' ? 'Tea glass' : category.name === 'Tailoring unit' ? 'Blouse stitching' : category.name, suggested: category.suggestedPrice, localLow: Math.round(category.suggestedPrice[0] * 0.86), localHigh: Math.round(category.suggestedPrice[1] * 1.08), margin: category.typicalMargin },
      { product: category.name === 'Grocery shop' ? 'Monthly essentials basket' : 'Premium / urgent service', suggested: [Math.round(category.suggestedPrice[0] * 1.2), Math.round(category.suggestedPrice[1] * 1.35)], localLow: Math.round(category.suggestedPrice[0] * 1.05), localHigh: Math.round(category.suggestedPrice[1] * 1.25), margin: category.typicalMargin + 6 },
    ],
    finance: { marginMoney: input.marginCapital, projectCost: loan.projectCost, loanAmount: loan.loanAmount, loanType: loan.loanType, interestRate: 10.5, tenureMonths: 60, moratoriumMonths: 3, emi: finance.emi, totalInterest: finance.totalInterest, totalPayable: finance.totalPayable },
    narrative: {
      summary: score > 70 ? `A ${category.name.toLowerCase()} in ${input.location.village} looks feasible if you win on convenience and dependable service.` : `This ${category.name.toLowerCase()} needs a cautious pilot because competition is already strong nearby.`,
      summaryHi: score > 70 ? `${input.location.village} में ${category.nameHi.toLowerCase()} सुविधा और भरोसेमंद सेवा के साथ चल सकता है।` : `यह ${category.nameHi.toLowerCase()} सावधानी से शुरू करें क्योंकि पास में प्रतिस्पर्धा अधिक है।`,
      nextSteps: ['Speak to 10 nearby households', 'Ask two suppliers for current rates', 'Start with a 30-day cash-flow notebook'],
    },
  }
}

export const sampleAnalysis = makeAnalysis('demo-001', { location: locations[0], marginCapital: 140000, categoryId: 'grocery' }, 82)
export const riskyAnalysis = makeAnalysis('risky-001', { location: locations[1], marginCapital: 90000, categoryId: 'tea' }, 54)
export const outOfRangeAnalysis = makeAnalysis('range-001', { location: locations[2], marginCapital: 700000, categoryId: 'poultry' }, 42)

export function buildAnalysis(input: { location: LocationInput; marginCapital: number; categoryId: string }): Analysis {
  const score = input.categoryId === 'tea' ? 61 : input.categoryId === 'poultry' ? 70 : 82
  return makeAnalysis(`analysis-${Date.now()}`, input, score)
}
