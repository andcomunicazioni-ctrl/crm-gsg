import { useState } from 'react'
import { useStore } from '../../store/useStore'
import { Field, IconButton, Input, PrimaryButton, SecondaryButton, Select, Textarea } from '../../components/ui/form'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { IconEdit, IconPlus, IconTrash } from '../../components/ui/icons'
import { formatCurrency, formatDate } from '../../lib/format'
import type { Vendita } from '../../types'

const emptyForm = {
  clienteId: '',
  preventivoId: '' as string,
  descrizione: '',
  data: new Date().toISOString().slice(0, 10),
  importo: 0,
  stato: 'In lavorazione' as Vendita['stato'],
}

const statoColors: Record<Vendita['stato'], string> = {
  'In lavorazione': 'bg-amber-100 text-amber-700',
  Confermata: 'bg-blue-100 text-blue-700',
  Consegnata: 'bg-green-100 text-green-700',
  Annullata: 'bg-red-100 text-red-700',
}

export default function VenditePage() {
  const vendite = useStore((s) => s.vendite)
  const clienti = useStore((s) => s.clienti)
  const preventivi = useStore((s) => s.preventivi)
  const addVendita = useStore((s) => s.addVendita)
  const updateVendita = useStore((s) => s.updateVendita)
  const deleteVendita = useStore((s) => s.deleteVendita)

  const [editing, setEditing] = useState<Vendita | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [toDelete, setToDelete] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  function clienteLabel(id: string) {
    const c = clienti.find((x) => x.id === id)
    return c ? `${c.cognome} ${c.nome}` : '-'
  }

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }
  function openEdit(v: Vendita) {
    setEditing(v)
    setForm({
      clienteId: v.clienteId,
      preventivoId: v.preventivoId ?? '',
      descrizione: v.descrizione,
      data: v.data.slice(0, 10),
      importo: v.importo,
      stato: v.stato,
    })
    setShowForm(true)
  }
  function handleSave() {
    const payload = { ...form, preventivoId: form.preventivoId || null, data: new Date(form.data).toISOString() }
    if (editing) updateVendita(editing.id, payload)
    else addVendita(payload)
    setShowForm(false)
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Vendite</h1>
          <p className="text-sm text-gray-500">{vendite.length} vendite registrate</p>
        </div>
        <PrimaryButton onClick={openNew}>
          <IconPlus width={16} height={16} /> Nuova Vendita
        </PrimaryButton>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Codice</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Descrizione</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Importo</th>
              <th className="px-4 py-3">Stato</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {vendite.map((v) => (
              <tr key={v.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{v.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{clienteLabel(v.clienteId)}</td>
                <td className="max-w-[200px] truncate px-4 py-2.5 text-gray-600">{v.descrizione}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(v.data)}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatCurrency(v.importo)}</td>
                <td className="px-4 py-2.5">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statoColors[v.stato]}`}>{v.stato}</span>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => openEdit(v)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(v.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {vendite.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                  Nessuna vendita registrata.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal
          title={editing ? 'Modifica Vendita' : 'Nuova Vendita'}
          onClose={() => setShowForm(false)}
          footer={
            <>
              <SecondaryButton onClick={() => setShowForm(false)}>Annulla</SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={!form.clienteId}>
                Salva
              </PrimaryButton>
            </>
          }
        >
          <div className="space-y-3">
            <Field label="Cliente">
              <Select value={form.clienteId} onChange={(e) => setForm({ ...form, clienteId: e.target.value })}>
                <option value="">Seleziona cliente...</option>
                {clienti.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.codice} · {c.cognome} {c.nome}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Preventivo collegato">
              <Select value={form.preventivoId} onChange={(e) => setForm({ ...form, preventivoId: e.target.value })}>
                <option value="">— Nessuno —</option>
                {preventivi.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.codice}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Descrizione">
              <Textarea rows={2} value={form.descrizione} onChange={(e) => setForm({ ...form, descrizione: e.target.value })} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Data">
                <Input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
              </Field>
              <Field label="Importo">
                <Input type="number" step="0.01" value={form.importo} onChange={(e) => setForm({ ...form, importo: Number(e.target.value) })} />
              </Field>
            </div>
            <Field label="Stato">
              <Select value={form.stato} onChange={(e) => setForm({ ...form, stato: e.target.value as Vendita['stato'] })}>
                <option value="In lavorazione">In lavorazione</option>
                <option value="Confermata">Confermata</option>
                <option value="Consegnata">Consegnata</option>
                <option value="Annullata">Annullata</option>
              </Select>
            </Field>
          </div>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questa vendita?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteVendita(toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
