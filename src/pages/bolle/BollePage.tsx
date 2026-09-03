import { useState } from 'react'
import { useStore } from '../../store/useStore'
import { Field, IconButton, Input, PrimaryButton, SecondaryButton, Select, Textarea } from '../../components/ui/form'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { IconEdit, IconPlus, IconTrash } from '../../components/ui/icons'
import { formatDate } from '../../lib/format'
import type { BollaAccompagno } from '../../types'

const emptyForm = {
  clienteId: '',
  venditaId: '' as string,
  data: new Date().toISOString().slice(0, 10),
  causale: 'Vendita',
  numeroColli: 1,
  note: '',
}

export default function BollePage() {
  const bolle = useStore((s) => s.bolle)
  const clienti = useStore((s) => s.clienti)
  const vendite = useStore((s) => s.vendite)
  const addBolla = useStore((s) => s.addBolla)
  const updateBolla = useStore((s) => s.updateBolla)
  const deleteBolla = useStore((s) => s.deleteBolla)

  const [editing, setEditing] = useState<BollaAccompagno | null>(null)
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
  function openEdit(b: BollaAccompagno) {
    setEditing(b)
    setForm({
      clienteId: b.clienteId,
      venditaId: b.venditaId ?? '',
      data: b.data.slice(0, 10),
      causale: b.causale,
      numeroColli: b.numeroColli,
      note: b.note,
    })
    setShowForm(true)
  }
  function handleSave() {
    const payload = { ...form, venditaId: form.venditaId || null, data: new Date(form.data).toISOString() }
    if (editing) updateBolla(editing.id, payload)
    else addBolla(payload)
    setShowForm(false)
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Bolle di Accompagno</h1>
          <p className="text-sm text-gray-500">{bolle.length} bolle emesse</p>
        </div>
        <PrimaryButton onClick={openNew}>
          <IconPlus width={16} height={16} /> Nuova Bolla
        </PrimaryButton>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Codice</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Causale</th>
              <th className="px-4 py-3">N. Colli</th>
              <th className="px-4 py-3">Note</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bolle.map((b) => (
              <tr key={b.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{b.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{clienteLabel(b.clienteId)}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(b.data)}</td>
                <td className="px-4 py-2.5 text-gray-600">{b.causale}</td>
                <td className="px-4 py-2.5 text-gray-600">{b.numeroColli}</td>
                <td className="max-w-[200px] truncate px-4 py-2.5 text-gray-500">{b.note}</td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => openEdit(b)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(b.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {bolle.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                  Nessuna bolla presente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal
          title={editing ? 'Modifica Bolla' : 'Nuova Bolla di Accompagno'}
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
            <Field label="Vendita collegata">
              <Select value={form.venditaId} onChange={(e) => setForm({ ...form, venditaId: e.target.value })}>
                <option value="">— Nessuna —</option>
                {vendite.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.codice}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Data">
                <Input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
              </Field>
              <Field label="N. Colli">
                <Input
                  type="number"
                  min={1}
                  value={form.numeroColli}
                  onChange={(e) => setForm({ ...form, numeroColli: Number(e.target.value) })}
                />
              </Field>
            </div>
            <Field label="Causale">
              <Input value={form.causale} onChange={(e) => setForm({ ...form, causale: e.target.value })} />
            </Field>
            <Field label="Note">
              <Textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            </Field>
          </div>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questa bolla di accompagno?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteBolla(toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
