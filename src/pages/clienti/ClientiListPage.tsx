import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { IconButton, Input, PrimaryButton } from '../../components/ui/form'
import { IconEdit, IconPlus, IconSearch, IconTrash } from '../../components/ui/icons'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { NuovoClienteModal } from './NuovoClienteModal'

export default function ClientiListPage() {
  const clienti = useStore((s) => s.clienti)
  const deleteCliente = useStore((s) => s.deleteCliente)
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [toDelete, setToDelete] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return clienti
    return clienti.filter((c) =>
      [c.cognome, c.nome, c.email, c.telefono, c.codice].some((v) => v.toLowerCase().includes(q)),
    )
  }, [clienti, query])

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Anagrafica Clienti</h1>
          <p className="text-sm text-gray-500">{clienti.length} clienti registrati</p>
        </div>
        <PrimaryButton onClick={() => setShowNew(true)}>
          <IconPlus width={16} height={16} /> Nuovo Cliente
        </PrimaryButton>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <div className="relative w-72">
          <IconSearch className="pointer-events-none absolute left-2.5 top-2.5 text-gray-400" width={16} height={16} />
          <Input className="pl-8" placeholder="Cerca cliente..." value={query} onChange={(e) => setQuery(e.target.value)} />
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
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{c.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">
                  {c.cognome} {c.nome}
                </td>
                <td className="px-4 py-2.5 text-gray-600">{c.email || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.telefono || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.indirizzo.indirizzo || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.indirizzo.cap || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.indirizzo.citta || '-'}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.indirizzo.provincia || '-'}</td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => navigate(`/clienti/${c.id}`)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(c.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center text-gray-400">
                  Nessun cliente trovato.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showNew && <NuovoClienteModal onClose={() => setShowNew(false)} />}
      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare il cliente?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteCliente(toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
