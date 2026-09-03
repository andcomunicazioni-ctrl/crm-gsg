import { useRef, useState } from 'react'
import { useStore } from '../../store/useStore'
import { IconButton, PrimaryButton } from '../../components/ui/form'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { IconPaperclip, IconTrash, IconUpload } from '../../components/ui/icons'
import { formatDate } from '../../lib/format'

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function AllegatiPage() {
  const allegati = useStore((s) => s.allegati)
  const addAllegato = useStore((s) => s.addAllegato)
  const deleteAllegato = useStore((s) => s.deleteAllegato)
  const fileInput = useRef<HTMLInputElement>(null)
  const [toDelete, setToDelete] = useState<string | null>(null)

  function handleFiles(files: FileList | null) {
    if (!files) return
    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => {
        addAllegato({
          nome: file.name,
          tipo: file.type || 'application/octet-stream',
          dimensione: file.size,
          dataUrl: reader.result as string,
        })
      }
      reader.readAsDataURL(file)
    })
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">Allegati</h1>
          <p className="text-sm text-gray-500">{allegati.length} file caricati</p>
        </div>
        <PrimaryButton onClick={() => fileInput.current?.click()}>
          <IconUpload width={16} height={16} /> Carica Allegato
        </PrimaryButton>
        <input
          ref={fileInput}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              <th className="px-4 py-3">Nome File</th>
              <th className="px-4 py-3">Tipo</th>
              <th className="px-4 py-3">Dimensione</th>
              <th className="px-4 py-3">Caricato il</th>
              <th className="px-4 py-3 text-right">Azioni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {allegati.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-4 py-2.5 font-medium text-gray-800">
                  <a href={a.dataUrl} download={a.nome} className="flex items-center gap-2 hover:text-brand-700">
                    <IconPaperclip width={14} height={14} /> {a.nome}
                  </a>
                </td>
                <td className="px-4 py-2.5 text-gray-600">{a.tipo}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatSize(a.dimensione)}</td>
                <td className="px-4 py-2.5 text-gray-600">{formatDate(a.dataCaricamento)}</td>
                <td className="px-4 py-2.5">
                  <div className="flex justify-end">
                    <IconButton title="Elimina" variant="danger" onClick={() => setToDelete(a.id)}>
                      <IconTrash width={15} height={15} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
            {allegati.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-gray-400">
                  Nessun allegato caricato.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {toDelete && (
        <ConfirmDialog
          message="Sei sicuro di eliminare questo allegato?"
          onCancel={() => setToDelete(null)}
          onConfirm={() => {
            deleteAllegato(toDelete)
            setToDelete(null)
          }}
        />
      )}
    </div>
  )
}
