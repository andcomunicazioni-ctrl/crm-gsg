import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { Field, Input, PrimaryButton, SecondaryButton, SectionCard, SiNoToggle, Textarea } from '../../components/ui/form'
import type { Cliente } from '../../types'

const emptyCliente = (prefill?: Partial<Cliente>): Omit<Cliente, 'id' | 'codice' | 'createdAt' | 'updatedAt'> => ({
  cognome: prefill?.cognome ?? '',
  nome: prefill?.nome ?? '',
  codiceFiscale: '',
  partitaIva: '',
  email: prefill?.email ?? '',
  pec: '',
  iban: '',
  codiceSdi: '',
  telefono: prefill?.telefono ?? '',
  indirizzo: { indirizzo: '', cap: '', citta: '', provincia: '' },
  consegna: {
    piano: '',
    ballatoio: '',
    tipoPavimento: '',
    strada: '',
    ascensore: false,
    montacarichi: false,
    parcheggioPertinenza: false,
    zonaPedonale: false,
    zonaZtl: false,
    zoccoletto: '',
    infoConsegna: '',
  },
})

export default function ClienteFormPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const clienti = useStore((s) => s.clienti)
  const addCliente = useStore((s) => s.addCliente)
  const updateCliente = useStore((s) => s.updateCliente)

  const editing = useMemo(() => (id ? clienti.find((c) => c.id === id) : undefined), [clienti, id])
  const prefillState = (location.state as Partial<Cliente> | null) ?? undefined

  const [form, setForm] = useState<Omit<Cliente, 'id' | 'codice' | 'createdAt' | 'updatedAt'>>(
    editing
      ? {
          cognome: editing.cognome,
          nome: editing.nome,
          codiceFiscale: editing.codiceFiscale,
          partitaIva: editing.partitaIva,
          email: editing.email,
          pec: editing.pec,
          iban: editing.iban,
          codiceSdi: editing.codiceSdi,
          telefono: editing.telefono,
          indirizzo: editing.indirizzo,
          consegna: editing.consegna,
        }
      : emptyCliente(prefillState),
  )

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleSave() {
    if (editing) {
      updateCliente(editing.id, form)
    } else {
      addCliente(form)
    }
    navigate('/clienti')
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">{editing ? `Modifica Cliente ${editing.codice}` : 'Nuovo Cliente'}</h1>
          <p className="text-sm text-gray-500">Anagrafica completa del cliente</p>
        </div>
        <div className="flex gap-2">
          <SecondaryButton onClick={() => navigate('/clienti')}>Annulla</SecondaryButton>
          <PrimaryButton onClick={handleSave}>Salva</PrimaryButton>
        </div>
      </div>

      <div className="space-y-4">
        <SectionCard title="Dati Anagrafici">
          <Field label="Cognome">
            <Input value={form.cognome} onChange={(e) => set('cognome', e.target.value)} />
          </Field>
          <Field label="Nome">
            <Input value={form.nome} onChange={(e) => set('nome', e.target.value)} />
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
        </SectionCard>

        <SectionCard title="Dati di Consegna">
          <Field label="Piano">
            <Input value={form.consegna.piano} onChange={(e) => set('consegna', { ...form.consegna, piano: e.target.value })} />
          </Field>
          <Field label="Ballatoio">
            <Input value={form.consegna.ballatoio} onChange={(e) => set('consegna', { ...form.consegna, ballatoio: e.target.value })} />
          </Field>
          <Field label="Tipo di Pavimento">
            <Input
              value={form.consegna.tipoPavimento}
              onChange={(e) => set('consegna', { ...form.consegna, tipoPavimento: e.target.value })}
            />
          </Field>
          <Field label="Strada">
            <Input value={form.consegna.strada} onChange={(e) => set('consegna', { ...form.consegna, strada: e.target.value })} />
          </Field>
          <Field label="Ascensore">
            <SiNoToggle value={form.consegna.ascensore} onChange={(v) => set('consegna', { ...form.consegna, ascensore: v })} />
          </Field>
          <Field label="Montacarichi">
            <SiNoToggle value={form.consegna.montacarichi} onChange={(v) => set('consegna', { ...form.consegna, montacarichi: v })} />
          </Field>
          <Field label="Parcheggio Pertinenza">
            <SiNoToggle
              value={form.consegna.parcheggioPertinenza}
              onChange={(v) => set('consegna', { ...form.consegna, parcheggioPertinenza: v })}
            />
          </Field>
          <Field label="Zona Pedonale">
            <SiNoToggle value={form.consegna.zonaPedonale} onChange={(v) => set('consegna', { ...form.consegna, zonaPedonale: v })} />
          </Field>
          <Field label="Zona ZTL">
            <SiNoToggle value={form.consegna.zonaZtl} onChange={(v) => set('consegna', { ...form.consegna, zonaZtl: v })} />
          </Field>
          <Field label="Zoccoletto">
            <Input value={form.consegna.zoccoletto} onChange={(e) => set('consegna', { ...form.consegna, zoccoletto: e.target.value })} />
          </Field>
          <div className="sm:col-span-2 lg:col-span-3">
            <Field label="Info Consegna">
              <Textarea
                rows={3}
                value={form.consegna.infoConsegna}
                onChange={(e) => set('consegna', { ...form.consegna, infoConsegna: e.target.value })}
              />
            </Field>
          </div>
        </SectionCard>

        <div className="flex justify-end">
          <PrimaryButton onClick={handleSave}>Salva</PrimaryButton>
        </div>
      </div>
    </div>
  )
}
