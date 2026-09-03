import { useState } from 'react'
import { useStore } from '../../store/useStore'
import { Field, IconButton, Input, PrimaryButton, SecondaryButton, Select } from '../../components/ui/form'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { IconEdit, IconPlus, IconTrash } from '../../components/ui/icons'
import type { Condizione } from '../../types'

const emptyForm = { descrizione: '', scontoAcquisto: 0, scontoAcquistoExtra: 0, scontoAcquistoOver: 0, listinoId: '' as string }

export default function CondizioniPage() {
  const condizioni = useStore((s) => s.condizioni)
  const listini = useStore((s) => s.listini)
  const addCondizione = useStore((s) => s.addCondizione)
  const updateCondizione = useStore((s) => s.updateCondizione)
  const deleteCondizione = useStore((s) => s.deleteCondizione)

  const [editing, setEditing] = useState<Condizione | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [toDelete, setToDelete] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  function openEdit(c: Condizione) {
    setEditing(c)
    setForm({
      descrizione: c.descrizione,
      scontoAcquisto: c.scontoAcquisto,
      scontoAcquistoExtra: c.scontoAcquistoExtra,
      scontoAcquistoOver: c.scontoAcquistoOver,
      listinoId: c.listinoId ?? '',
    })
    setShowForm(true)
  }

  function handleSave() {
    const payload = { ...form, listinoId: form.listinoId || null }
    if (editing) updateCondizione(editing.id, payload)
    else addCondizione(payload)
    setShowForm(false)
  }

  function listinoLabel(id: string | null) {
    if (!id) return '-'
    const l = listini.find((x) => x.id === id)
    return l ? `${l.codice} · ${l.descrizione}` : '-'
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Condizioni di Sconto</h1>
          <p className="text-sm text-gray-500">{condizioni.length} condizioni configurate</p>
        </div>
        <PrimaryButton onClick={openNew}>
          <IconPlus width={16} height={16} />
        </PrimaryButton>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Descrizione</th>
              <th className="px-4 py-3">Sconto Acquisto</th>
              <th className="px-4 py-3">Sconto Extra</th>
              <th className="px-4 py-3">Sconto Over</th>
              <th className="px-4 py-3">Listino</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {condizioni.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-medium text-gray-800">{c.descrizione}</td>
                <td className="px-4 py-2.5 text-gray-600">{c.scontoAcquisto}%</td>
                <td className="px-4 py-2.5 text-gray-600">{c.scontoAcquistoExtra}%</td>
                <td className="px-4 py-2.5 text-gray-600">{c.scontoAcquistoOver}%</td>
                <td className="px-4 py-2.5 text-gray-600">{listinoLabel(c.listinoId)}</td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => openEdit(c)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(c.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {condizioni.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                  Nessuna condizione di sconto configurata.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal
          title={editing ? 'Modifica Condizione' : 'Nuova Condizione di Sconto'}
          onClose={() => setShowForm(false)}
          footer={
            <>
              <SecondaryButton onClick={() => setShowForm(false)}>Annulla</SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={!form.descrizione.trim()}>
                Salva
              </PrimaryButton>
            </>
          }
        >
          <div className="space-y-3">
            <Field label="Descrizione">
              <Input value={form.descrizione} onChange={(e) => setForm({ ...form, descrizione: e.target.value })} />
            </Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Sconto Acquisto %">
                <Input
                  type="number"
                  value={form.scontoAcquisto}
                  onChange={(e) => setForm({ ...form, scontoAcquisto: Number(e.target.value) })}
                />
              </Field>
              <Field label="Sconto Acquisto Extra %">
                <Input
                  type="number"
                  value={form.scontoAcquistoExtra}
                  onChange={(e) => setForm({ ...form, scontoAcquistoExtra: Number(e.target.value) })}
                />
              </Field>
              <Field label="Sconto Acquisto Over %">
                <Input
                  type="number"
                  value={form.scontoAcquistoOver}
                  onChange={(e) => setForm({ ...form, scontoAcquistoOver: Number(e.target.value) })}
                />
              </Field>
            </div>
            <Field label="Listino collegato">
              <Select value={form.listinoId} onChange={(e) => setForm({ ...form, listinoId: e.target.value })}>
                <option value="">— Nessuno —</option>
                {listini.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.codice} · {l.descrizione}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questa condizione di sconto?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteCondizione(toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
