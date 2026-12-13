export function formatINR(value: number, compact = false): string {
  if (!Number.isFinite(value)) return '₹0'
  if (compact) {
    if (Math.abs(value) >= 10000000) return `₹${(value / 10000000).toFixed(1)} Cr`
    if (Math.abs(value) >= 100000) return `₹${(value / 100000).toFixed(1)} L`
    if (Math.abs(value) >= 1000) return `₹${Math.round(value / 1000)}k`
  }
  return `₹${Math.round(value).toLocaleString('en-IN')}`
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString('en-IN')
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value))
}
