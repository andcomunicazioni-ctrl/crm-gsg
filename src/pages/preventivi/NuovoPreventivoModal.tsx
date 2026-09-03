import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '../../components/ui/Modal'
import { Field, IconButton, PrimaryButton, SecondaryButton, Select, Textarea } from '../../components/ui/form'
import { IconPlus } from '../../components/ui/icons'
import { useStore } from '../../store/useStore'

export function NuovoPreventivoModal({ onClose, onCreated }: { onClose: () => void; onCreated: (id: string) => void }) {
  const clienti = useStore((s) => s.clienti)
  const ivaTable = useStore((s) => s.ivaTable)
  const addPreventivo = useStore((s) => s.addPreventivo)
  const navigate = useNavigate()

  const [clienteId, setClienteId] = useState('')
  const [ivaId, setIvaId] = useState('')
  const [descrizione, setDescrizione] = useState('')

  function handleCreate() {
    const p = addPreventivo({ clienteId, ivaId: ivaId || null, descrizione })
    onCreated(p.id)
  }

  return (
    <Modal
      title="Nuovo Preventivo"
      onClose={onClose}
      footer={
        <>
          <SecondaryButton onClick={onClose}>Annulla</SecondaryButton>
          <PrimaryButton onClick={handleCreate} disabled={!clienteId}>
            Crea Preventivo
          </PrimaryButton>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Seleziona Cliente">
          <div className="flex gap-2">
            <Select value={clienteId} onChange={(e) => setClienteId(e.target.value)} className="flex-1">
              <option value="">Ricerca cliente...</option>
              {clienti.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.codice} · {c.cognome} {c.nome}
                </option>
              ))}
            </Select>
            <IconButton title="Crea nuovo cliente" onClick={() => navigate('/clienti/nuovo')}>
              <IconPlus width={16} height={16} />
            </IconButton>
          </div>
          {clienti.length === 0 && <p className="mt-1 text-xs text-amber-600">Nessun cliente presente: crealo con il tasto +.</p>}
        </Field>
        <Field label="IVA">
          <Select value={ivaId} onChange={(e) => setIvaId(e.target.value)}>
            <option value="">Seleziona aliquota IVA...</option>
            {ivaTable.map((v) => (
              <option key={v.id} value={v.id}>
                {v.descrizione} ({v.aliquota}%)
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Descrizione">
          <Textarea rows={3} value={descrizione} onChange={(e) => setDescrizione(e.target.value)} />
        </Field>
      </div>
    </Modal>
  )
}
