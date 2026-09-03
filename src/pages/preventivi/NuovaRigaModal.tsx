import { useState } from 'react'
import { Modal } from '../../components/ui/Modal'
import { Field, Input, PrimaryButton, SecondaryButton, Select } from '../../components/ui/form'
import { useStore } from '../../store/useStore'

export function NuovaRigaModal({
  preventivoId,
  onClose,
}: {
  preventivoId: string
  onClose: () => void
}) {
  const listini = useStore((s) => s.listini)
  const addRiga = useStore((s) => s.addRigaPreventivo)
  const [listinoId, setListinoId] = useState('')
  const [descrizione, setDescrizione] = useState('')

  function handleSave() {
    addRiga(preventivoId, { listinoId, descrizione })
    onClose()
  }

  return (
    <Modal
      title="Nuova Riga Preventivo"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Annulla</SecondaryButton>
          <PrimaryButton onClick={handleSave} disabled={!listinoId}>
            Salva
          </PrimaryButton>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Listino">
          <Select value={listinoId} onChange={(e) => setListinoId(e.target.value)}>
            <option value="">Seleziona listino...</option>
            {listini.map((l) => (
              <option key={l.id} value={l.id}>
                {l.codice} · {l.descrizione}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Descrizione">
          <Input value={descrizione} onChange={(e) => setDescrizione(e.target.value)} />
        </Field>
      </div>
    </Modal>
  )
}
