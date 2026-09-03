import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '../../components/ui/Modal'
import { Field, Input, PrimaryButton, SecondaryButton } from '../../components/ui/form'
import { useStore } from '../../store/useStore'
import type { Cliente } from '../../types'

export function NuovoClienteModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const findDuplicati = useStore((s) => s.findClienteDuplicati)
  const [cognome, setCognome] = useState('')
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [duplicati, setDuplicati] = useState<Cliente[] | null>(null)

  function goToFullForm() {
    navigate('/clienti/nuovo', { state: { cognome, nome, email, telefono } })
  }

  function handleSubmit() {
    const found = findDuplicati({ cognome, nome, email, telefono })
    if (found.length > 0) {
      setDuplicati(found)
    } else {
      goToFullForm()
    }
  }

  return (
    <Modal
      title="Nuovo Cliente"
      onClose={onClose}
      footer={
        duplicati ? (
          <>
            <SecondaryButton onClick={onClose}>Annulla</SecondaryButton>
            <PrimaryButton onClick={goToFullForm}>Continua comunque</PrimaryButton>
          </>
        ) : (
          <>
            <SecondaryButton onClick={onClose}>Annulla</SecondaryButton>
            <PrimaryButton onClick={handleSubmit}>Continua</PrimaryButton>
          </>
        )
      }
    >
      {duplicati ? (
        <div className="space-y-3">
          <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2.5 text-sm text-amber-800">
            Il cliente è già stato creato. Trovati {duplicati.length} cliente/i con dati in comune.
          </div>
          <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200">
            {duplicati.map((c) => (
              <li key={c.id} className="px-3 py-2 text-sm">
                <span className="font-medium text-gray-700">{c.codice}</span> — {c.cognome} {c.nome} · {c.email} · {c.telefono}
              </li>
            ))}
          </ul>
          <p className="text-xs text-gray-500">Puoi comunque proseguire e creare un nuovo cliente.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <Field label="Cognome / Nome Azienda">
            <Input value={cognome} onChange={(e) => setCognome(e.target.value)} placeholder="Rossi Srl" />
          </Field>
          <Field label="Nome">
            <Input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Mario" />
          </Field>
          <Field label="Email">
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="mario@rossi.it" />
          </Field>
          <Field label="Telefono">
            <Input value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="333 1234567" />
          </Field>
        </div>
      )}
    </Modal>
  )
}
