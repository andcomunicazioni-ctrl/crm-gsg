import { useRef, useState } from 'react'
import { Modal } from '../../components/ui/Modal'
import { IconButton, SecondaryButton } from '../../components/ui/form'
import { IconEdit, IconPlus, IconTrash, IconUpload } from '../../components/ui/icons'
import { useStore } from '../../store/useStore'
import { formatCurrency } from '../../lib/format'
import { ProdottoFormModal } from './ProdottoFormModal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import type { Preventivo, PreventivoRiga, ProdottoPreventivo } from '../../types'

export function RigaEditorModal({
  preventivo,
  riga,
  onClose,
}: {
  preventivo: Preventivo
  riga: PreventivoRiga
  onClose: () => void
}) {
  const listini = useStore((s) => s.listini)
  const fornitori = useStore((s) => s.fornitori)
  const updateRiga = useStore((s) => s.updateRigaPreventivo)
  const fileInput = useRef<HTMLInputElement>(null)

  const [showProdottoForm, setShowProdottoForm] = useState(false)
  const [editingProdotto, setEditingProdotto] = useState<ProdottoPreventivo | null>(null)
  const [toDelete, setToDelete] = useState<string | null>(null)
  const [cadImported, setCadImported] = useState(false)

  const listino = listini.find((l) => l.id === riga.listinoId)
  const fornitore = listino ? fornitori.find((f) => f.id === listino.fornitoreId) : undefined

  function saveProdotto(data: Omit<ProdottoPreventivo, 'id'>) {
    const prodotti = editingProdotto
      ? riga.prodotti.map((p) => (p.id === editingProdotto.id ? { ...p, ...data } : p))
      : [...riga.prodotti, { ...data, id: crypto.randomUUID() }]
    updateRiga(preventivo.id, riga.id, { prodotti })
    setShowProdottoForm(false)
    setEditingProdotto(null)
  }

  function deleteProdotto(id: string) {
    updateRiga(preventivo.id, riga.id, { prodotti: riga.prodotti.filter((p) => p.id !== id) })
    setToDelete(null)
  }

  return (
    <Modal title="Dettaglio Riga Preventivo" onClose={onClose} width="max-w-3xl" footer={<SecondaryButton onClick={onClose}>Chiudi</SecondaryButton>}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 px-4 py-3">
        <div className="flex gap-8 text-sm">
          <div>
            <div className="text-xs font-medium uppercase text-gray-400">Fornitore</div>
            <div className="font-medium text-gray-800">{fornitore?.ragioneSociale ?? '-'}</div>
          </div>
          <div>
            <div className="text-xs font-medium uppercase text-gray-400">Listino</div>
            <div className="font-medium text-gray-800">
              {listino ? `${listino.codice} · ${listino.descrizione}` : '-'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {listino?.modalita === 'CAD' && (
            <>
              <IconButton
                title="Importa file CAD (.xml)"
                onClick={() => fileInput.current?.click()}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-white">
                  <IconUpload width={14} height={14} />
                </span>
              </IconButton>
              <input
                ref={fileInput}
                type="file"
                accept=".xml"
                className="hidden"
                onChange={() => setCadImported(true)}
              />
              {cadImported && <span className="text-xs text-green-600">File importato</span>}
            </>
          )}
          <IconButton
            title="Aggiungi prodotto manualmente"
            onClick={() => {
              setEditingProdotto(null)
              setShowProdottoForm(true)
            }}
          >
            <IconPlus width={16} height={16} />
          </IconButton>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-3 py-2.5">Cod. Articolo</th>
              <th className="px-3 py-2.5">Cod. Modello</th>
              <th className="px-3 py-2.5">Tipo</th>
              <th className="px-3 py-2.5">Descrizione</th>
              <th className="px-3 py-2.5">Prezzo Listino</th>
              <th className="px-3 py-2.5">Prezzo Vendita</th>
              <th className="px-3 py-2.5 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {riga.prodotti.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-3 py-2 font-mono text-xs text-gray-500">{p.codiceArticolo}</td>
                <td className="px-3 py-2 text-gray-600">{p.codiceModello}</td>
                <td className="px-3 py-2 text-gray-600">{p.tipoArticolo}</td>
                <td className="px-3 py-2 font-medium text-gray-800">{p.descrizione}</td>
                <td className="px-3 py-2 text-gray-600">{formatCurrency(p.prezzoListino)}</td>
                <td className="px-3 py-2 text-gray-600">{formatCurrency(p.prezzoVendita)}</td>
                <td className="px-3 py-2">
                  <div className="flex justify-end gap-2">
                    <IconButton
                      title="Modifica"
                      onClick={() => {
                        setEditingProdotto(p)
                        setShowProdottoForm(true)
                      }}
                    >
                      <IconEdit width={14} height={14} />
                    </IconButton>
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(p.id)}>
                      <IconTrash width={14} height={14} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {riga.prodotti.length === 0 && (
              <tr>
                <td colSpan={7} className="px-3 py-8 text-center text-gray-400">
                  Nessun prodotto inserito. Usa il tasto + per aggiungerne uno.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showProdottoForm && (
        <ProdottoFormModal
          initial={editingProdotto}
          onClose={() => {
            setShowProdottoForm(false)
            setEditingProdotto(null)
          }}
          onSave={saveProdotto}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questo prodotto?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => deleteProdotto(toDelete)}
        />
      )}
    </Modal>
  )
}
