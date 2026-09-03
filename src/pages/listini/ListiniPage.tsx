import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { Field, IconButton, Input, PrimaryButton, SecondaryButton, Select } from '../../components/ui/form'
import { Modal } from '../../components/ui/Modal'
import { IconCheckCircle, IconEdit, IconMinusCircle, IconPlus, IconTrash } from '../../components/ui/icons'
import type { Listino, ModalitaListino } from '../../types'
import { ListinoDeleteConfirm } from './ListinoDeleteConfirm'

const emptyForm = { descrizione: '', fornitoreId: '', modalita: 'MANUALE' as ModalitaListino, manuale: true, daListino: false }

function StatusCircle({ active }: { active: boolean }) {
  return active ? <IconCheckCircle width={20} height={20} /> : <IconMinusCircle width={20} height={20} />
}

export default function ListiniPage() {
  const listini = useStore((s) => s.listini)
  const fornitori = useStore((s) => s.fornitori)
  const addListino = useStore((s) => s.addListino)
  const updateListino = useStore((s) => s.updateListino)
  const deleteListino = useStore((s) => s.deleteListino)
  const navigate = useNavigate()

  const [editing, setEditing] = useState<Listino | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [toDelete, setToDelete] = useState<Listino | null>(null)
  const [form, setForm] = useState(emptyForm)

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  function openEdit(l: Listino) {
    setEditing(l)
    setForm({ descrizione: l.descrizione, fornitoreId: l.fornitoreId, modalita: l.modalita, manuale: l.manuale, daListino: l.daListino })
    setShowForm(true)
  }

  function handleSave() {
    if (editing) {
      updateListino(editing.id, form)
      setShowForm(false)
    } else {
      const created = addListino(form)
      setShowForm(false)
      if (form.modalita === 'MANUALE') navigate(`/listini/${created.id}/articoli`)
    }
  }

  function fornitoreLabel(id: string) {
    const f = fornitori.find((x) => x.id === id)
    return f ? f.ragioneSociale : '-'
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Listini</h1>
          <p className="text-sm text-gray-500">{listini.length} listini caricati</p>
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
              <th className="px-4 py-3">Descrizione</th>
              <th className="px-4 py-3">Fornitore</th>
              <th className="px-4 py-3">Modalità</th>
              <th className="px-4 py-3 text-center">Manuale</th>
              <th className="px-4 py-3 text-center">Da Listino</th>
              <th className="px-4 py-3">Articoli</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {listini.map((l) => (
              <tr key={l.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-mono text-xs text-gray-500">{l.codice}</td>
                <td className="px-4 py-2.5 font-medium text-gray-800">{l.descrizione}</td>
                <td className="px-4 py-2.5 text-gray-600">{fornitoreLabel(l.fornitoreId)}</td>
                <td className="px-4 py-2.5 text-gray-600">{l.modalita}</td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-center">
                    <StatusCircle active={l.manuale} />
                  </div>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-center">
                    <StatusCircle active={l.daListino} />
                  </div>
                </td>
                <td className="px-4 py-2.5">
                  <button className="text-brand-600 hover:underline" onClick={() => navigate(`/listini/${l.id}/articoli`)}>
                    {l.articoli.length} articoli
                  </button>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end gap-2">
                    <IconButton title="Modifica" onClick={() => openEdit(l)}>
                      <IconEdit width={15} height={15} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(l)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {listini.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-gray-400">
                  Nessun listino caricato.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal
          title={editing ? `Modifica Listino ${editing.codice}` : 'Nuovo Listino'}
          onClose={() => setShowForm(false)}
          footer={
            <>
              <SecondaryButton onClick={() => setShowForm(false)}>Annulla</SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={!form.descrizione.trim() || !form.fornitoreId}>
                Salva
              </PrimaryButton>
            </>
          }
        >
          <div className="space-y-3">
            {editing && (
              <Field label="Codice Listino">
                <Input value={editing.codice} disabled />
              </Field>
            )}
            {!editing && (
              <Field label="Codice Listino" hint="Generato automaticamente con prefisso NE">
                <Input value="NE-xxxx" disabled />
              </Field>
            )}
            <Field label="Descrizione">
              <Input value={form.descrizione} onChange={(e) => setForm({ ...form, descrizione: e.target.value })} />
            </Field>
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
            <Field label="Modalità">
              <Select value={form.modalita} onChange={(e) => setForm({ ...form, modalita: e.target.value as ModalitaListino })}>
                <option value="MANUALE">Manuale</option>
                <option value="CAD">CAD (importazione file .xml)</option>
                <option value="NEXT">Next</option>
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Manuale">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, manuale: !form.manuale })}
                  className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <StatusCircle active={form.manuale} /> {form.manuale ? 'Attivo' : 'Non attivo'}
                </button>
              </Field>
              <Field label="Da Listino">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, daListino: !form.daListino })}
                  className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <StatusCircle active={form.daListino} /> {form.daListino ? 'Attivo' : 'Non attivo'}
                </button>
              </Field>
            </div>
          </div>
        </Modal>
      )}

      {toDelete && (
        <ListinoDeleteConfirm
          listino={toDelete}
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteListino(toDelete.id)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
