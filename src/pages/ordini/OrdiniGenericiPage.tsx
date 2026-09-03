import { useState } from 'react'
import { useStore } from '../../store/useStore'
import { Field, IconButton, Input, PrimaryButton, SecondaryButton, Select, Textarea } from '../../components/ui/form'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { IconEdit, IconPlus, IconTrash } from '../../components/ui/icons'
import { formatDate } from '../../lib/format'
import type { OrdineGenerico } from '../../types'

const emptyForm = { riferimento: '', data: new Date().toISOString().slice(0, 10), stato: 'Aperto' as OrdineGenerico['stato'], note: '' }

export default function OrdiniGenericiPage() {
  const ordini = useStore((s) => s.ordiniGenerici)
  const addOrdine = useStore((s) => s.addOrdineGenerico)
  const updateOrdine = useStore((s) => s.updateOrdineGenerico)
  const deleteOrdine = useStore((s) => s.deleteOrdineGenerico)

  const [editing, setEditing] = useState<OrdineGenerico | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [toDelete, setToDelete] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }
  function openEdit(o: OrdineGenerico) {
    setEditing(o)
    setForm({ riferimento: o.riferimento, data: o.data.slice(0, 10), stato: o.stato, note: o.note })
    setShowForm(true)
  }
  function handleSave() {
    const payload = { ...form, data: new Date(form.data).toISOString() }
    if (editing) updateOrdine(editing.id, payload)
    else addOrdine(payload)
    setShowForm(false)
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Ordini</h1>
          <p className="text-sm text-gray-500">{ordini.length} ordini registrati</p>
        </div>
        <PrimaryButton onClick={openNew}>
          <IconPlus width={16} height={16} />
        </PrimaryButton>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Codice</th>
              <th className="px-4 py-3">Riferimento</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Stato</th>
              <th className="px-4 py-3">Note</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {ordini.map((o) => (
              <tr key={o.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{o.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{o.riferimento}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(o.data)}</td>
                <td className="px-4 py-2.5">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${o.stato === 'Aperto' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                    {o.stato}
                  </span>
                </td>
                <td className="max-w-[220px] truncate px-4 py-2.5 text-gray-500">{o.note}</td>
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
                <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                  Nessun ordine presente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal
          title={editing ? 'Modifica Ordine' : 'Nuovo Ordine'}
          onClose={() => setShowForm(false)}
          footer={
            <>
              <SecondaryButton onClick={() => setShowForm(false)}>Annulla</SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={!form.riferimento.trim()}>
                Salva
              </PrimaryButton>
            </>
          }
        >
          <div className="space-y-3">
            <Field label="Riferimento">
              <Input value={form.riferimento} onChange={(e) => setForm({ ...form, riferimento: e.target.value })} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Data">
                <Input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
              </Field>
              <Field label="Stato">
                <Select value={form.stato} onChange={(e) => setForm({ ...form, stato: e.target.value as OrdineGenerico['stato'] })}>
                  <option value="Aperto">Aperto</option>
                  <option value="Chiuso">Chiuso</option>
                </Select>
              </Field>
            </div>
            <Field label="Note">
              <Textarea rows={3} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            </Field>
          </div>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questo ordine?"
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
