import { useState } from 'react'
import { Modal } from '../../components/ui/Modal'
import { Field, Input, PrimaryButton, SecondaryButton, Textarea } from '../../components/ui/form'
import type { ProdottoPreventivo } from '../../types'

const emptyForm = {
  codiceArticolo: '',
  codiceModello: '',
  tipoArticolo: '',
  descrizione: '',
  prezzoListino: 0,
  prezzoVendita: 0,
  note: '',
}

export function ProdottoFormModal({
  initial,
  onClose,
  onSave,
}: {
  initial?: ProdottoPreventivo | null
  onClose: () => void
  onSave: (data: typeof emptyForm) => void
}) {
  const [form, setForm] = useState(initial ? { ...initial } : emptyForm)

  return (
    <Modal
      title={initial ? 'Modifica Prodotto' : 'Nuovo Prodotto'}
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Annulla</SecondaryButton>
          <PrimaryButton onClick={() => onSave(form)} disabled={!form.descrizione.trim()}>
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
  )
}
