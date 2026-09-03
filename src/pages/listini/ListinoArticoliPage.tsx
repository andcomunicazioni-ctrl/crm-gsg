import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { Field, IconButton, Input, PrimaryButton, SecondaryButton, Textarea } from '../../components/ui/form'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { IconEdit, IconPlus, IconTrash } from '../../components/ui/icons'
import { formatCurrency } from '../../lib/format'
import type { ArticoloListino } from '../../types'

const emptyForm = {
  codiceArticolo: '',
  codiceModello: '',
  tipoArticolo: '',
  descrizione: '',
  prezzoListino: 0,
  prezzoVendita: 0,
  note: '',
}

export default function ListinoArticoliPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const listino = useStore((s) => s.listini.find((l) => l.id === id))
  const addArticolo = useStore((s) => s.addArticoloListino)
  const updateArticolo = useStore((s) => s.updateArticoloListino)
  const deleteArticolo = useStore((s) => s.deleteArticoloListino)

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<ArticoloListino | null>(null)
  const [toDelete, setToDelete] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  if (!listino) {
    return (
      <div className="text-sm text-gray-500">
        Listino non trovato. <button className="text-brand-600 underline" onClick={() => navigate('/listini')}>Torna ai listini</button>
      </div>
    )
  }

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  function openEdit(a: ArticoloListino) {
    setEditing(a)
    setForm({ ...a })
    setShowForm(true)
  }

  function handleSave() {
    if (editing) updateArticolo(listino!.id, editing.id, form)
    else addArticolo(listino!.id, form)
    setShowForm(false)
  }

  return (
    <div>
      <button className="mb-3 text-sm text-brand-600 hover:underline" onClick={() => navigate('/listini')}>
        ← Torna ai listini
      </button>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Articoli — {listino.codice} · {listino.descrizione}
          </h1>
          <p className="text-sm text-gray-500">{listino.articoli.length} articoli inseriti manualmente</p>
        </div>
        <PrimaryButton onClick={openNew}>
          <IconPlus width={16} height={16} /> Aggiungi Articolo
        </PrimaryButton>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Codice Articolo</th>
              <th className="px-4 py-3">Codice Modello</th>
              <th className="px-4 py-3">Tipo Articolo</th>
              <th className="px-4 py-3">Descrizione</th>
              <th className="px-4 py-3">Prezzo Listino</th>
              <th className="px-4 py-3">Prezzo Vendita</th>
              <th className="px-4 py-3">Note</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {listino.articoli.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{a.codiceArticolo}</td>
                <td className="px-4 py-2.5 text-gray-600">{a.codiceModello}</td>
                <td className="px-4 py-2.5 text-gray-600">{a.tipoArticolo}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{a.descrizione}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatCurrency(a.prezzoListino)}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatCurrency(a.prezzoVendita)}</td>
                <td className="max-w-[160px] truncate px-4 py-2.5 text-gray-500">{a.note}</td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => openEdit(a)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(a.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {listino.articoli.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-gray-400">
                  Nessun articolo inserito.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal
          title={editing ? 'Modifica Articolo' : 'Nuovo Articolo'}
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
            <div className="grid grid-cols-2 gap-3">
              <Field label="Codice Articolo">
                <Input value={form.codiceArticolo} onChange={(e) => setForm({ ...form, codiceArticolo: e.target.value })} />
              </Field>
              <Field label="Codice Modello">
                <Input value={form.codiceModello} onChange={(e) => setForm({ ...form, codiceModello: e.target.value })} />
              </Field>
            </div>
            <Field label="Tipo Articolo">
              <Input value={form.tipoArticolo} onChange={(e) => setForm({ ...form, tipoArticolo: e.target.value })} />
            </Field>
            <Field label="Descrizione">
              <Input value={form.descrizione} onChange={(e) => setForm({ ...form, descrizione: e.target.value })} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Prezzo Listino">
                <Input
                  type="number"
                  step="0.01"
                  value={form.prezzoListino}
                  onChange={(e) => setForm({ ...form, prezzoListino: Number(e.target.value) })}
                />
              </Field>
              <Field label="Prezzo di Vendita">
                <Input
                  type="number"
                  step="0.01"
                  value={form.prezzoVendita}
                  onChange={(e) => setForm({ ...form, prezzoVendita: Number(e.target.value) })}
                />
              </Field>
            </div>
            <Field label="Note">
              <Textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            </Field>
          </div>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questo articolo?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteArticolo(listino.id, toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
