import { useState } from 'react'
import type { Listino } from '../../types'
import { Input, PrimaryButton, SecondaryButton } from '../../components/ui/form'

export function ListinoDeleteConfirm({
  listino,
  onCancel,
  onConfirm,
}: {
  listino: Listino
  onCancel: () => void
  onConfirm: () => void
}) {
  const [value, setValue] = useState('')
  const authorized = value.trim() === listino.codice

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
        <h3 className="mb-2 text-sm font-semibold text-gray-800">Eliminazione Listino</h3>
        <p className="mb-1 text-sm text-gray-700">
          Per cancellare il listino <span className="font-semibold">{listino.codice}</span> scrivere il codice nel riquadro sottostante.
        </p>
        <p className="mb-3 text-sm font-medium text-red-600">L'operazione è irreversibile.</p>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-gray-500">Digita il codice del listino</label>
        <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder={listino.codice} className="mb-1" />
        <p className="mb-4 text-xs text-gray-400">Inserendo il codice del listino si autorizza la cancellazione.</p>
        <div className="flex justify-end gap-2">
          <SecondaryButton onClick={onCancel}>Annulla</SecondaryButton>
          <PrimaryButton
            className="bg-red-600 hover:bg-red-700"
            disabled={!authorized}
            onClick={onConfirm}
          >
            Elimina definitivamente
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}
