import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { IconButton, Input, PrimaryButton } from '../../components/ui/form'
import { IconEdit, IconPlus, IconSearch, IconTrash } from '../../components/ui/icons'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { NuovoFornitoreModal } from './NuovoFornitoreModal'

export default function FornitoriListPage() {
  const fornitori = useStore((s) => s.fornitori)
  const deleteFornitore = useStore((s) => s.deleteFornitore)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [toDelete, setToDelete] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return fornitori
    return fornitori.filter((f) => [f.ragioneSociale, f.email, f.telefono, f.codice].some((v) => v.toLowerCase().includes(q)))
  }, [fornitori, query])

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Anagrafica Fornitori</h1>
          <p className="text-sm text-gray-500">{fornitori.length} fornitori registrati</p>
        </div>
        <PrimaryButton onClick={() => setShowNew(true)}>
          <IconPlus width={16} height={16} /> Nuovo Fornitore
        </PrimaryButton>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <div className="relative w-72">
          <IconSearch className="pointer-events-none absolute left-2.5 top-2.5 text-gray-400" width={16} height={16} />
          <Input className="pl-8" placeholder="Cerca fornitore..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Codice</th>
              <th className="px-4 py-3">Ragione Sociale</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Telefono</th>
              <th className="px-4 py-3">Indirizzo</th>
              <th className="px-4 py-3">CAP</th>
              <th className="px-4 py-3">Città</th>
              <th className="px-4 py-3">Prov.</th>
              <th className="px-4 py-3">Nazione</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((f) => (
              <tr key={f.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{f.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{f.ragioneSociale}</td>
                <td className="px-4 py-2.5 text-gray-600">{f.email || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{f.telefono || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{f.indirizzo.indirizzo || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{f.indirizzo.cap || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{f.indirizzo.citta || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{f.indirizzo.provincia || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{f.indirizzo.nazione || '-'}</td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => navigate(`/fornitori/${f.id}`)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(f.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={10} className="px-4 py-10 text-center text-gray-400">
                  Nessun fornitore trovato.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showNew && <NuovoFornitoreModal onClose={() => setShowNew(false)} />}
      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare il fornitore?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteFornitore(toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
