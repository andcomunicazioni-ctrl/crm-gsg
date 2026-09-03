import { useState } from 'react'
import { useStore } from '../../store/useStore'
import { Field, IconButton, Input, PrimaryButton, SecondaryButton, Select, Textarea } from '../../components/ui/form'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { IconEdit, IconPlus, IconTrash } from '../../components/ui/icons'
import { formatCurrency, formatDate } from '../../lib/format'
import type { OrdineFornitore } from '../../types'

const emptyForm = {
  fornitoreId: '',
  listinoId: '' as string,
  descrizione: '',
  data: new Date().toISOString().slice(0, 10),
  importo: 0,
  stato: 'Bozza' as OrdineFornitore['stato'],
}

const statoColors: Record<OrdineFornitore['stato'], string> = {
  Bozza: 'bg-gray-100 text-gray-700',
  Inviato: 'bg-amber-100 text-amber-700',
  Confermato: 'bg-blue-100 text-blue-700',
  Ricevuto: 'bg-green-100 text-green-700',
}

export default function OrdiniFornitoriPage() {
  const ordini = useStore((s) => s.ordiniFornitore)
  const fornitori = useStore((s) => s.fornitori)
  const listini = useStore((s) => s.listini)
  const addOrdine = useStore((s) => s.addOrdineFornitore)
  const updateOrdine = useStore((s) => s.updateOrdineFornitore)
  const deleteOrdine = useStore((s) => s.deleteOrdineFornitore)

  const [editing, setEditing] = useState<OrdineFornitore | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [toDelete, setToDelete] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  function fornitoreLabel(id: string) {
    const f = fornitori.find((x) => x.id === id)
    return f ? f.ragioneSociale : '-'
  }

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }
  function openEdit(o: OrdineFornitore) {
    setEditing(o)
    setForm({
      fornitoreId: o.fornitoreId,
      listinoId: o.listinoId ?? '',
      descrizione: o.descrizione,
      data: o.data.slice(0, 10),
      importo: o.importo,
      stato: o.stato,
    })
    setShowForm(true)
  }
  function handleSave() {
    const payload = { ...form, listinoId: form.listinoId || null, data: new Date(form.data).toISOString() }
    if (editing) updateOrdine(editing.id, payload)
    else addOrdine(payload)
    setShowForm(false)
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Ordini Fornitori</h1>
          <p className="text-sm text-gray-500">{ordini.length} ordini fornitore</p>
        </div>
        <PrimaryButton onClick={openNew}>
          <IconPlus width={16} height={16} /> Nuovo Ordine
        </PrimaryButton>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Codice</th>
              <th className="px-4 py-3">Fornitore</th>
              <th className="px-4 py-3">Descrizione</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Importo</th>
              <th className="px-4 py-3">Stato</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {ordini.map((o) => (
              <tr key={o.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{o.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{fornitoreLabel(o.fornitoreId)}</td>
                <td className="max-w-[200px] truncate px-4 py-2.5 text-gray-600">{o.descrizione}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(o.data)}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatCurrency(o.importo)}</td>
                <td className="px-4 py-2.5">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statoColors[o.stato]}`}>{o.stato}</span>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => openEdit(o)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(o.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {ordini.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                  Nessun ordine fornitore presente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal
          title={editing ? 'Modifica Ordine Fornitore' : 'Nuovo Ordine Fornitore'}
          onClose={() => setShowForm(false)}
          footer={
            <>
              <SecondaryButton onClick={() => setShowForm(false)}>Annulla</SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={!form.fornitoreId}>
                Salva
              </PrimaryButton>
            </>
          }
        >
          <div className="space-y-3">
            <Field label="Fornitore">
              <Select value={form.fornitoreId} onChange={(e) => setForm({ ...form, fornitoreId: e.target.value })}>
                <option value="">Seleziona fornitore...</option>
                {fornitori.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.codice} · {f.ragioneSociale}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Listino">
              <Select value={form.listinoId} onChange={(e) => setForm({ ...form, listinoId: e.target.value })}>
                <option value="">— Nessuno —</option>
                {listini.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.codice} · {l.descrizione}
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
              <Select value={form.stato} onChange={(e) => setForm({ ...form, stato: e.target.value as OrdineFornitore['stato'] })}>
                <option value="Bozza">Bozza</option>
                <option value="Inviato">Inviato</option>
                <option value="Confermato">Confermato</option>
                <option value="Ricevuto">Ricevuto</option>
              </Select>
            </Field>
          </div>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questo ordine fornitore?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteOrdine(toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
