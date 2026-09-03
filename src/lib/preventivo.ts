import type { Preventivo, PreventivoRiga } from '../types'

export function rigaImporto(riga: PreventivoRiga) {
  return riga.prodotti.reduce((sum, p) => sum + (p.prezzoVendita || 0), 0)
}

export function preventivoImporto(preventivo: Preventivo) {
  return preventivo.righe.reduce((sum, r) => sum + rigaImporto(r), 0)
}
