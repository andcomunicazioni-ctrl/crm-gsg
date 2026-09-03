import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { Field, Input, PrimaryButton, SecondaryButton, SectionCard } from '../../components/ui/form'
import type { Fornitore } from '../../types'

const emptyFornitore = (prefill?: Partial<Fornitore>): Omit<Fornitore, 'id' | 'codice' | 'createdAt' | 'updatedAt'> => ({
  ragioneSociale: prefill?.ragioneSociale ?? '',
  codiceFiscale: '',
  partitaIva: '',
  email: prefill?.email ?? '',
  pec: '',
  iban: '',
  codiceSdi: '',
  telefono: prefill?.telefono ?? '',
  indirizzo: { indirizzo: '', cap: '', citta: '', provincia: '', nazione: 'Italia' },
})

export default function FornitoreFormPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const fornitori = useStore((s) => s.fornitori)
  const addFornitore = useStore((s) => s.addFornitore)
  const updateFornitore = useStore((s) => s.updateFornitore)

  const editing = useMemo(() => (id ? fornitori.find((f) => f.id === id) : undefined), [fornitori, id])
  const prefillState = (location.state as Partial<Fornitore> | null) ?? undefined

  const [form, setForm] = useState<Omit<Fornitore, 'id' | 'codice' | 'createdAt' | 'updatedAt'>>(
    editing
      ? {
          ragioneSociale: editing.ragioneSociale,
          codiceFiscale: editing.codiceFiscale,
          partitaIva: editing.partitaIva,
          email: editing.email,
          pec: editing.pec,
          iban: editing.iban,
          codiceSdi: editing.codiceSdi,
          telefono: editing.telefono,
          indirizzo: editing.indirizzo,
        }
      : emptyFornitore(prefillState),
  )

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleSave() {
    if (editing) {
      updateFornitore(editing.id, form)
    } else {
      addFornitore(form)
    }
    navigate('/fornitori')
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            {editing ? `Modifica Fornitore ${editing.codice}` : 'Nuovo Fornitore'}
          </h1>
          <p className="text-sm text-gray-500">Anagrafica completa del fornitore</p>
        </div>
        <div className="flex gap-2">
          <SecondaryButton onClick={() => navigate('/fornitori')}>Annulla</SecondaryButton>
          <PrimaryButton onClick={handleSave}>Salva</PrimaryButton>
        </div>
      </div>

      <div className="space-y-4">
        <SectionCard title="Dati Anagrafici">
          <Field label="Ragione Sociale">
            <Input value={form.ragioneSociale} onChange={(e) => set('ragioneSociale', e.target.value)} />
          </Field>
          <Field label="Codice Fiscale">
            <Input value={form.codiceFiscale} onChange={(e) => set('codiceFiscale', e.target.value.toUpperCase())} />
          </Field>
          <Field label="Partita IVA">
            <Input value={form.partitaIva} onChange={(e) => set('partitaIva', e.target.value)} />
          </Field>
          <Field label="Email">
            <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
          </Field>
          <Field label="PEC">
            <Input type="email" value={form.pec} onChange={(e) => set('pec', e.target.value)} />
          </Field>
          <Field label="IBAN">
            <Input value={form.iban} onChange={(e) => set('iban', e.target.value.toUpperCase())} />
          </Field>
          <Field label="Codice SDI">
            <Input value={form.codiceSdi} onChange={(e) => set('codiceSdi', e.target.value.toUpperCase())} />
          </Field>
          <Field label="Telefono">
            <Input value={form.telefono} onChange={(e) => set('telefono', e.target.value)} />
          </Field>
        </SectionCard>

        <SectionCard title="Indirizzo">
          <Field label="Indirizzo">
            <Input value={form.indirizzo.indirizzo} onChange={(e) => set('indirizzo', { ...form.indirizzo, indirizzo: e.target.value })} />
          </Field>
          <Field label="CAP">
            <Input value={form.indirizzo.cap} onChange={(e) => set('indirizzo', { ...form.indirizzo, cap: e.target.value })} />
          </Field>
          <Field label="Città">
            <Input value={form.indirizzo.citta} onChange={(e) => set('indirizzo', { ...form.indirizzo, citta: e.target.value })} />
          </Field>
          <Field label="Provincia">
            <Input
              maxLength={2}
              value={form.indirizzo.provincia}
              onChange={(e) => set('indirizzo', { ...form.indirizzo, provincia: e.target.value.toUpperCase() })}
            />
          </Field>
          <Field label="Nazione">
            <Input value={form.indirizzo.nazione ?? ''} onChange={(e) => set('indirizzo', { ...form.indirizzo, nazione: e.target.value })} />
          </Field>
        </SectionCard>

        <div className="flex justify-end">
          <PrimaryButton onClick={handleSave}>Salva</PrimaryButton>
        </div>
      </div>
    </div>
  )
}
