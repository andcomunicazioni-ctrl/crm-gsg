export function formatDate(iso: string | null | undefined) {
  if (!iso) return '-'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleDateString('it-IT')
}

export function formatCurrency(v: number) {
  return (v || 0).toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })
}
