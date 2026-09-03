import { useEffect, useRef } from 'react'
import { useStore } from '../../store/useStore'
import { Field, Input, PrimaryButton, SectionCard, Select, Textarea } from '../../components/ui/form'
import { IconGear, IconUpload } from '../../components/ui/icons'
import { FONT_FAMILY_OPTIONS, FONT_SIZE_OPTIONS, LAYOUT_COLOR_PRESETS, applyTheme } from '../../lib/theme'

export default function ImpostazioniPage() {
  const settings = useStore((s) => s.settings)
  const updateSettings = useStore((s) => s.updateSettings)
  const logoInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    applyTheme(settings)
  }, [settings])

  function handleLogo(file: File | undefined) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => updateSettings({ azienda: { ...settings.azienda, logoDataUrl: reader.result as string } })
    reader.readAsDataURL(file)
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-5 flex items-center gap-2.5">
        <IconGear width={22} height={22} className="text-brand-600" />
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Impostazioni</h1>
          <p className="text-sm text-gray-500">Personalizza l'aspetto del CRM e i dati aziendali</p>
        </div>
      </div>

      <div className="space-y-4">
        <SectionCard title="Aspetto">
          <Field label="Font">
            <Select value={settings.fontFamily} onChange={(e) => updateSettings({ fontFamily: e.target.value })}>
              {FONT_FAMILY_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Grandezza Font">
            <Select value={settings.fontSize} onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}>
              {FONT_SIZE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}px
                </option>
              ))}
            </Select>
          </Field>
          <div className="sm:col-span-2 lg:col-span-3">
            <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-gray-500">Colore del Layout</span>
            <div className="flex flex-wrap gap-2">
              {LAYOUT_COLOR_PRESETS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.label}
                  onClick={() => updateSettings({ layoutColor: c.value })}
                  className={`h-9 w-9 rounded-full border-2 ${settings.layoutColor === c.value ? 'border-gray-800' : 'border-transparent'}`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
              <input
                type="color"
                value={settings.layoutColor}
                onChange={(e) => updateSettings({ layoutColor: e.target.value })}
                className="h-9 w-9 cursor-pointer rounded-full border border-gray-300 p-0.5"
                title="Colore personalizzato"
              />
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Dati Anagrafici Azienda"
          right={
            <button
              type="button"
              onClick={() => logoInput.current?.click()}
              className="flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:underline"
            >
              <IconUpload width={13} height={13} /> Carica Logo
            </button>
          }
        >
          <input
            ref={logoInput}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleLogo(e.target.files?.[0])}
          />
          {settings.azienda.logoDataUrl && (
            <div className="sm:col-span-2 lg:col-span-3">
              <img src={settings.azienda.logoDataUrl} alt="logo" className="h-16 object-contain" />
            </div>
          )}
          <Field label="Ragione Sociale">
            <Input
              value={settings.azienda.ragioneSociale}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, ragioneSociale: e.target.value } })}
            />
          </Field>
          <Field label="Partita IVA">
            <Input
              value={settings.azienda.partitaIva}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, partitaIva: e.target.value } })}
            />
          </Field>
          <Field label="Codice Fiscale">
            <Input
              value={settings.azienda.codiceFiscale}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, codiceFiscale: e.target.value.toUpperCase() } })}
            />
          </Field>
          <Field label="Indirizzo">
            <Input
              value={settings.azienda.indirizzo}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, indirizzo: e.target.value } })}
            />
          </Field>
          <Field label="CAP">
            <Input value={settings.azienda.cap} onChange={(e) => updateSettings({ azienda: { ...settings.azienda, cap: e.target.value } })} />
          </Field>
          <Field label="Città">
            <Input
              value={settings.azienda.citta}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, citta: e.target.value } })}
            />
          </Field>
          <Field label="Provincia">
            <Input
              maxLength={2}
              value={settings.azienda.provincia}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, provincia: e.target.value.toUpperCase() } })}
            />
          </Field>
          <Field label="Telefono">
            <Input
              value={settings.azienda.telefono}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, telefono: e.target.value } })}
            />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              value={settings.azienda.email}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, email: e.target.value } })}
            />
          </Field>
          <Field label="PEC">
            <Input
              type="email"
              value={settings.azienda.pec}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, pec: e.target.value } })}
            />
          </Field>
          <Field label="IBAN">
            <Input
              value={settings.azienda.iban}
              onChange={(e) => updateSettings({ azienda: { ...settings.azienda, iban: e.target.value.toUpperCase() } })}
            />
          </Field>
        </SectionCard>

        <div className="flex justify-end">
          <PrimaryButton onClick={() => applyTheme(settings)}>Applica</PrimaryButton>
        </div>
      </div>
    </div>
  )
}
