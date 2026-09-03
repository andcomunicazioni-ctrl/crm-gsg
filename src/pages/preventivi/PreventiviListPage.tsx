import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { Input, PrimaryButton } from '../../components/ui/form'
import { IconPlus, IconSearch } from '../../components/ui/icons'
import { formatCurrency, formatDate } from '../../lib/format'
import { preventivoImporto } from '../../lib/preventivo'
import { NuovoPreventivoModal } from './NuovoPreventivoModal'

export default function PreventiviListPage() {
  const preventivi = useStore((s) => s.preventivi)
  const clienti = useStore((s) => s.clienti)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [showNew, setShowNew] = useState(false)

  function clienteLabel(id: string) {
    const c = clienti.find((x) => x.id === id)
    return c ? `${c.cognome} ${c.nome}` : 'Cliente non trovato'
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return preventivi
    return preventivi.filter((p) => clienteLabel(p.clienteId).toLowerCase().includes(q))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preventivi, query, clienti])

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="relative w-80">
          <IconSearch className="pointer-events-none absolute left-2.5 top-2.5 text-gray-400" width={16} height={16} />
          <Input className="pl-8" placeholder="Cerca per nome cliente..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <PrimaryButton onClick={() => setShowNew(true)}>
          <IconPlus width={16} height={16} /> Nuovo Preventivo
        </PrimaryButton>
      </div>

      <h1 className="mb-1 text-xl font-semibold text-gray-800">Preventivi</h1>
      <p className="mb-4 text-sm text-gray-500">{preventivi.length} preventivi creati</p>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Codice</th>
              <th className="px-4 py-3">Ragione Sociale</th>
              <th className="px-4 py-3">Descrizione</th>
              <th className="px-4 py-3">Data Creazione</th>
              <th className="px-4 py-3">Ultima Modifica</th>
              <th className="px-4 py-3">Data Consegna</th>
              <th className="px-4 py-3">Importo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((p) => (
              <tr key={p.id} className="cursor-pointer hover:bg-gray-50" onClick={() => navigate(`/preventivi/${p.id}`)}>
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{p.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{clienteLabel(p.clienteId)}</td>
                <td className="max-w-[220px] truncate px-4 py-2.5 text-gray-600">{p.descrizione || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(p.dataCreazione)}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(p.dataModifica)}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(p.dataConsegna)}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{formatCurrency(preventivoImporto(p))}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                  Nessun preventivo trovato.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showNew && <NuovoPreventivoModal onClose={() => setShowNew(false)} onCreated={(id) => navigate(`/preventivi/${id}`)} />}
    </div>
  )
}
