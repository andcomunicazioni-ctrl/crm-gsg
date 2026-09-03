import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { IconButton, PrimaryButton, SecondaryButton } from '../../components/ui/form'
import { IconEdit, IconPlus, IconTrash } from '../../components/ui/icons'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { formatCurrency, formatDate } from '../../lib/format'
import { rigaImporto, preventivoImporto } from '../../lib/preventivo'
import { NuovaRigaModal } from './NuovaRigaModal'
import { RigaEditorModal } from './RigaEditorModal'
import type { PreventivoRiga } from '../../types'

export default function PreventivoDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const preventivo = useStore((s) => s.preventivi.find((p) => p.id === id))
  const cliente = useStore((s) => s.clienti.find((c) => c.id === preventivo?.clienteId))
  const listini = useStore((s) => s.listini)
  const azienda = useStore((s) => s.settings.azienda)
  const updatePreventivo = useStore((s) => s.updatePreventivo)
  const deleteRiga = useStore((s) => s.deleteRigaPreventivo)

  const [showNuovaRiga, setShowNuovaRiga] = useState(false)
  const [editRiga, setEditRiga] = useState<PreventivoRiga | null>(null)
  const [toDelete, setToDelete] = useState<string | null>(null)

  if (!preventivo || !cliente) {
    return (
      <div className="text-sm text-gray-500">
        Preventivo non trovato.{' '}
        <button className="text-brand-600 underline" onClick={() => navigate('/preventivi')}>
          Torna ai preventivi
        </button>
      </div>
    )
  }

  function listinoLabel(listinoId: string) {
    const l = listini.find((x) => x.id === listinoId)
    return l ? `${l.codice} · ${l.descrizione}` : '-'
  }

  const indirizzoFatturazione = `${cliente.indirizzo.indirizzo}, ${cliente.indirizzo.cap} ${cliente.indirizzo.citta} (${cliente.indirizzo.provincia})`

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex items-center justify-between">
        <button className="text-sm text-brand-600 hover:underline" onClick={() => navigate('/preventivi')}>
          ← Torna ai preventivi
        </button>
        <div className="text-sm font-mono text-gray-500">{preventivo.codice}</div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          {azienda.logoDataUrl ? (
            <img src={azienda.logoDataUrl} alt="logo" className="mb-3 h-14 object-contain" />
          ) : (
            <div className="mb-3 text-lg font-bold text-brand-700">{azienda.ragioneSociale || 'GSG Design'}</div>
          )}
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Data creazione</dt>
              <dd className="font-medium text-gray-800">{formatDate(preventivo.dataCreazione)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Data modifica</dt>
              <dd className="font-medium text-gray-800">{formatDate(preventivo.dataModifica)}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Indirizzo di fatturazione</dt>
              <dd className="font-medium text-gray-800">{indirizzoFatturazione}</dd>
            </div>
          </dl>
          <div className="mt-3 flex gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={preventivo.rilievo}
                onChange={(e) => updatePreventivo(preventivo.id, { rilievo: e.target.checked })}
              />
              Rilievo
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={preventivo.ivaApplicata}
                onChange={(e) => updatePreventivo(preventivo.id, { ivaApplicata: e.target.checked })}
              />
              IVA
            </label>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-700">Dati Cliente</h3>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Codice cliente</dt>
              <dd className="font-mono text-xs font-medium text-gray-800">{cliente.codice}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Nome e Cognome</dt>
              <dd className="font-medium text-gray-800">
                {cliente.cognome} {cliente.nome}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Codice Fiscale</dt>
              <dd className="font-medium text-gray-800">{cliente.codiceFiscale || '-'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Telefono / Email</dt>
              <dd className="font-medium text-gray-800">
                {cliente.telefono || '-'} · {cliente.email || '-'}
              </dd>
            </div>
          </dl>
          <label className="mt-3 flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={preventivo.indirizzoConsegnaCoincide}
              onChange={(e) => updatePreventivo(preventivo.id, { indirizzoConsegnaCoincide: e.target.checked })}
            />
            Indirizzo di consegna coincide con l'indirizzo di fatturazione
          </label>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-700">Righe Preventivo</h3>
          <PrimaryButton onClick={() => setShowNuovaRiga(true)}>
            <IconPlus width={16} height={16} />
          </PrimaryButton>
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-3 py-2.5">Codice Preventivo</th>
                <th className="px-3 py-2.5">Listino</th>
                <th className="px-3 py-2.5">Descrizione</th>
                <th className="px-3 py-2.5">Importo</th>
                <th className="px-3 py-2.5 text-right">Azioni</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {preventivo.righe.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2.5 font-mono text-xs text-gray-500">{preventivo.codice}</td>
                  <td className="px-3 py-2.5 text-gray-600">{listinoLabel(r.listinoId)}</td>
                  <td className="px-3 py-2.5 font-medium text-gray-800">{r.descrizione}</td>
                  <td className="px-3 py-2.5 text-gray-600">{formatCurrency(rigaImporto(r))}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex justify-end gap-2">
                      <IconButton title="Modifica" onClick={() => setEditRiga(r)}>
                        <IconEdit width={15} height={15} />
                      </IconButton>
                      <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(r.id)}>
                        <IconTrash width={15} height={15} />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}
              {preventivo.righe.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-3 py-8 text-center text-gray-400">
                    Nessuna riga aggiunta. Usa il tasto + per aggiungere un listino.
                  </td>
                </tr>
              )}
            </tbody>
            {preventivo.righe.length > 0 && (
              <tfoot>
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={3} className="px-3 py-2.5 text-right text-sm font-semibold text-gray-600">
                    Totale
                  </td>
                  <td colSpan={2} className="px-3 py-2.5 text-sm font-bold text-gray-900">
                    {formatCurrency(preventivoImporto(preventivo))}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {showNuovaRiga && <NuovaRigaModal preventivoId={preventivo.id} onClose={() => setShowNuovaRiga(false)} />}
      {editRiga && (
        <RigaEditorModal
          preventivo={preventivo}
          riga={preventivo.righe.find((r) => r.id === editRiga.id) ?? editRiga}
          onClose={() => setEditRiga(null)}
        />
      )}
      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questa riga di preventivo?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteRiga(preventivo.id, toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
