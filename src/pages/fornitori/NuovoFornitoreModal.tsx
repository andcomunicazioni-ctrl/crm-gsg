import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '../../components/ui/Modal'
import { Field, Input, PrimaryButton, SecondaryButton } from '../../components/ui/form'
import { useStore } from '../../store/useStore'
import type { Fornitore } from '../../types'

export function NuovoFornitoreModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const findDuplicati = useStore((s) => s.findFornitoreDuplicati)
  const [ragioneSociale, setRagioneSociale] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [duplicati, setDuplicati] = useState<Fornitore[] | null>(null)

  function goToFullForm() {
    navigate('/fornitori/nuovo', { state: { ragioneSociale, email, telefono } })
  }

  function handleSubmit() {
    const found = findDuplicati({ ragioneSociale, email, telefono })
    if (found.length > 0) {
      setDuplicati(found)
    } else {
      goToFullForm()
    }
  }

  return (
    <Modal
      title="Nuovo Fornitore"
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
            Il fornitore è già stato creato. Trovati {duplicati.length} fornitore/i con dati in comune.
          </div>
          <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200">
            {duplicati.map((f) => (
              <li key={f.id} className="px-3 py-2 text-sm">
                <span className="font-medium text-gray-700">{f.codice}</span> — {f.ragioneSociale} · {f.email} · {f.telefono}
              </li>
            ))}
          </ul>
          <p className="text-xs text-gray-500">Puoi comunque proseguire e creare un nuovo fornitore.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <Field label="Ragione Sociale">
            <Input value={ragioneSociale} onChange={(e) => setRagioneSociale(e.target.value)} placeholder="Legno & Design Srl" />
          </Field>
          <Field label="Email">
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field label="Telefono">
            <Input value={telefono} onChange={(e) => setTelefono(e.target.value)} />
          </Field>
        </div>
      )}
    </Modal>
  )
}
