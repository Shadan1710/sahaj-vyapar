import { apiRequest } from '../client'
import { buildAnalysis, categories, locations, sampleAnalysis } from '../mocks/data'
import type { Analysis, AnalysisInput, Category, LocationInput } from '../../types'

const useMocks = String(import.meta.env.VITE_USE_MOCKS ?? 'true') !== 'false'
const wait = (ms = 820) => new Promise((resolve) => window.setTimeout(resolve, ms))

export async function getCategories(): Promise<Category[]> {
  if (!useMocks) return apiRequest<Category[]>('/api/categories')
  await wait(500)
  return categories
}

export async function searchLocations(query: string): Promise<LocationInput[]> {
  if (!useMocks) return apiRequest<LocationInput[]>(`/api/locations/search?q=${encodeURIComponent(query)}`)
  await wait(450)
  if (!query.trim()) return locations
  return locations.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))
}

export async function submitAnalysis(input: AnalysisInput): Promise<{ id: string }> {
  if (!useMocks) return apiRequest<{ id: string }>('/api/analyses', { method: 'POST', body: JSON.stringify(input) })
  await wait(1000)
  const analysis = buildAnalysis(input)
  localStorage.setItem(`analysis:${analysis.id}`, JSON.stringify(analysis))
  return { id: analysis.id }
}

export async function getAnalysis(id: string): Promise<Analysis> {
  if (!useMocks) return apiRequest<Analysis>(`/api/analyses/${id}`)
  await wait(720)
  const stored = localStorage.getItem(`analysis:${id}`)
  if (stored) return JSON.parse(stored) as Analysis
  return sampleAnalysis
}

export async function getSavedReports(): Promise<Analysis[]> {
  await wait(450)
  const items: Analysis[] = []
  Object.keys(localStorage).filter((key) => key.startsWith('analysis:')).forEach((key) => {
    try { items.push(JSON.parse(localStorage.getItem(key) || '') as Analysis) } catch { /* ignore malformed draft */ }
  })
  return items.length ? items : [sampleAnalysis]
}
