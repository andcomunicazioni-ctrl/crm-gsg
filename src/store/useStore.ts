import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type {
  Allegato,
  AppSettings,
  BollaAccompagno,
  Cliente,
  Condizione,
  Fornitore,
  Listino,
  OrdineFornitore,
  OrdineGenerico,
  Preventivo,
  PreventivoRiga,
  Vendita,
  VoceIva,
} from '../types'

type Prefix = 'CLI' | 'FOR' | 'PRE' | 'NE' | 'VEN' | 'ORF' | 'BOL' | 'ORD'

interface Counters {
  CLI: number
  FOR: number
  PRE: number
  NE: number
  VEN: number
  ORF: number
  BOL: number
  ORD: number
}

const defaultSettings: AppSettings = {
  fontFamily: "'Inter', system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  fontSize: 14,
  layoutColor: '#4f46e5',
  azienda: {
    ragioneSociale: 'GSG Design',
    indirizzo: '',
    cap: '',
    citta: '',
    provincia: '',
    partitaIva: '',
    codiceFiscale: '',
    telefono: '',
    email: '',
    pec: '',
    iban: '',
    logoDataUrl: '',
  },
}

const defaultIva: VoceIva[] = [
  { id: nanoid(), descrizione: 'IVA 22% - Ordinaria', aliquota: 22 },
  { id: nanoid(), descrizione: 'IVA 10% - Ridotta (mobili)', aliquota: 10 },
  { id: nanoid(), descrizione: 'IVA 4% - Prima casa', aliquota: 4 },
  { id: nanoid(), descrizione: 'Esente / Non imponibile', aliquota: 0 },
]

interface StoreState {
  counters: Counters
  clienti: Cliente[]
  fornitori: Fornitore[]
  listini: Listino[]
  condizioni: Condizione[]
  ivaTable: VoceIva[]
  preventivi: Preventivo[]
  vendite: Vendita[]
  ordiniFornitore: OrdineFornitore[]
  bolle: BollaAccompagno[]
  ordiniGenerici: OrdineGenerico[]
  allegati: Allegato[]
  settings: AppSettings

  nextCode: (prefix: Prefix) => string

  addCliente: (c: Omit<Cliente, 'id' | 'codice' | 'createdAt' | 'updatedAt'>) => Cliente
  updateCliente: (id: string, patch: Partial<Cliente>) => void
  deleteCliente: (id: string) => void
  findClienteDuplicati: (fields: { nome?: string; cognome?: string; email?: string; telefono?: string }) => Cliente[]

  addFornitore: (f: Omit<Fornitore, 'id' | 'codice' | 'createdAt' | 'updatedAt'>) => Fornitore
  updateFornitore: (id: string, patch: Partial<Fornitore>) => void
  deleteFornitore: (id: string) => void
  findFornitoreDuplicati: (fields: { ragioneSociale?: string; email?: string; telefono?: string }) => Fornitore[]

  addListino: (l: Omit<Listino, 'id' | 'codice' | 'createdAt' | 'updatedAt' | 'articoli'>) => Listino
  updateListino: (id: string, patch: Partial<Listino>) => void
  deleteListino: (id: string) => void
  addArticoloListino: (listinoId: string, articolo: Omit<Listino['articoli'][number], 'id'>) => void
  updateArticoloListino: (listinoId: string, articoloId: string, patch: Partial<Listino['articoli'][number]>) => void
  deleteArticoloListino: (listinoId: string, articoloId: string) => void

  addCondizione: (c: Omit<Condizione, 'id' | 'createdAt'>) => void
  updateCondizione: (id: string, patch: Partial<Condizione>) => void
  deleteCondizione: (id: string) => void

  addPreventivo: (p: { clienteId: string; ivaId: string | null; descrizione: string }) => Preventivo
  updatePreventivo: (id: string, patch: Partial<Preventivo>) => void
  deletePreventivo: (id: string) => void
  addRigaPreventivo: (preventivoId: string, riga: { listinoId: string; descrizione: string }) => void
  updateRigaPreventivo: (preventivoId: string, rigaId: string, patch: Partial<PreventivoRiga>) => void
  deleteRigaPreventivo: (preventivoId: string, rigaId: string) => void

  addVendita: (v: Omit<Vendita, 'id' | 'codice'>) => void
  updateVendita: (id: string, patch: Partial<Vendita>) => void
  deleteVendita: (id: string) => void

  addOrdineFornitore: (o: Omit<OrdineFornitore, 'id' | 'codice'>) => void
  updateOrdineFornitore: (id: string, patch: Partial<OrdineFornitore>) => void
  deleteOrdineFornitore: (id: string) => void

  addBolla: (b: Omit<BollaAccompagno, 'id' | 'codice'>) => void
  updateBolla: (id: string, patch: Partial<BollaAccompagno>) => void
  deleteBolla: (id: string) => void

  addOrdineGenerico: (o: Omit<OrdineGenerico, 'id' | 'codice'>) => void
  updateOrdineGenerico: (id: string, patch: Partial<OrdineGenerico>) => void
  deleteOrdineGenerico: (id: string) => void

  addAllegato: (a: Omit<Allegato, 'id' | 'dataCaricamento'>) => void
  deleteAllegato: (id: string) => void

  updateSettings: (patch: Partial<AppSettings>) => void
}

function pad(n: number) {
  return String(n).padStart(4, '0')
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      counters: { CLI: 0, FOR: 0, PRE: 0, NE: 0, VEN: 0, ORF: 0, BOL: 0, ORD: 0 },
      clienti: [],
      fornitori: [],
      listini: [],
      condizioni: [],
      ivaTable: defaultIva,
      preventivi: [],
      vendite: [],
      ordiniFornitore: [],
      bolle: [],
      ordiniGenerici: [],
      allegati: [],
      settings: defaultSettings,

      nextCode: (prefix) => {
        const n = get().counters[prefix] + 1
        set((s) => ({ counters: { ...s.counters, [prefix]: n } }))
        return `${prefix}-${pad(n)}`
      },

      addCliente: (c) => {
        const codice = get().nextCode('CLI')
        const now = new Date().toISOString()
        const cliente: Cliente = { ...c, id: nanoid(), codice, createdAt: now, updatedAt: now }
        set((s) => ({ clienti: [...s.clienti, cliente] }))
        return cliente
      },
      updateCliente: (id, patch) =>
        set((s) => ({
          clienti: s.clienti.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: new Date().toISOString() } : c)),
        })),
      deleteCliente: (id) => set((s) => ({ clienti: s.clienti.filter((c) => c.id !== id) })),
      findClienteDuplicati: ({ nome, cognome, email, telefono }) => {
        const norm = (v?: string) => (v ?? '').trim().toLowerCase()
        return get().clienti.filter((c) => {
          if (nome && norm(c.nome) === norm(nome) && norm(cognome) === norm(c.cognome) && norm(nome) !== '') return true
          if (email && norm(email) !== '' && norm(c.email) === norm(email)) return true
          if (telefono && norm(telefono) !== '' && norm(c.telefono) === norm(telefono)) return true
          return false
        })
      },

      addFornitore: (f) => {
        const codice = get().nextCode('FOR')
        const now = new Date().toISOString()
        const fornitore: Fornitore = { ...f, id: nanoid(), codice, createdAt: now, updatedAt: now }
        set((s) => ({ fornitori: [...s.fornitori, fornitore] }))
        return fornitore
      },
      updateFornitore: (id, patch) =>
        set((s) => ({
          fornitori: s.fornitori.map((f) => (f.id === id ? { ...f, ...patch, updatedAt: new Date().toISOString() } : f)),
        })),
      deleteFornitore: (id) => set((s) => ({ fornitori: s.fornitori.filter((f) => f.id !== id) })),
      findFornitoreDuplicati: ({ ragioneSociale, email, telefono }) => {
        const norm = (v?: string) => (v ?? '').trim().toLowerCase()
        return get().fornitori.filter((f) => {
          if (ragioneSociale && norm(ragioneSociale) !== '' && norm(f.ragioneSociale) === norm(ragioneSociale)) return true
          if (email && norm(email) !== '' && norm(f.email) === norm(email)) return true
          if (telefono && norm(telefono) !== '' && norm(f.telefono) === norm(telefono)) return true
          return false
        })
      },

      addListino: (l) => {
        const codice = get().nextCode('NE')
        const now = new Date().toISOString()
        const listino: Listino = { ...l, id: nanoid(), codice, articoli: [], createdAt: now, updatedAt: now }
        set((s) => ({ listini: [...s.listini, listino] }))
        return listino
      },
      updateListino: (id, patch) =>
        set((s) => ({
          listini: s.listini.map((l) => (l.id === id ? { ...l, ...patch, updatedAt: new Date().toISOString() } : l)),
        })),
      deleteListino: (id) => set((s) => ({ listini: s.listini.filter((l) => l.id !== id) })),
      addArticoloListino: (listinoId, articolo) =>
        set((s) => ({
          listini: s.listini.map((l) =>
            l.id === listinoId ? { ...l, articoli: [...l.articoli, { ...articolo, id: nanoid() }] } : l,
          ),
        })),
      updateArticoloListino: (listinoId, articoloId, patch) =>
        set((s) => ({
          listini: s.listini.map((l) =>
            l.id === listinoId
              ? { ...l, articoli: l.articoli.map((a) => (a.id === articoloId ? { ...a, ...patch } : a)) }
              : l,
          ),
        })),
      deleteArticoloListino: (listinoId, articoloId) =>
        set((s) => ({
          listini: s.listini.map((l) =>
            l.id === listinoId ? { ...l, articoli: l.articoli.filter((a) => a.id !== articoloId) } : l,
          ),
        })),

      addCondizione: (c) =>
        set((s) => ({
          condizioni: [...s.condizioni, { ...c, id: nanoid(), createdAt: new Date().toISOString() }],
        })),
      updateCondizione: (id, patch) =>
        set((s) => ({ condizioni: s.condizioni.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      deleteCondizione: (id) => set((s) => ({ condizioni: s.condizioni.filter((c) => c.id !== id) })),

      addPreventivo: (p) => {
        const codice = get().nextCode('PRE')
        const now = new Date().toISOString()
        const preventivo: Preventivo = {
          id: nanoid(),
          codice,
          clienteId: p.clienteId,
          ivaId: p.ivaId,
          descrizione: p.descrizione,
          dataCreazione: now,
          dataModifica: now,
          dataConsegna: null,
          rilievo: false,
          ivaApplicata: true,
          indirizzoConsegnaCoincide: true,
          righe: [],
        }
        set((s) => ({ preventivi: [...s.preventivi, preventivo] }))
        return preventivo
      },
      updatePreventivo: (id, patch) =>
        set((s) => ({
          preventivi: s.preventivi.map((p) =>
            p.id === id ? { ...p, ...patch, dataModifica: new Date().toISOString() } : p,
          ),
        })),
      deletePreventivo: (id) => set((s) => ({ preventivi: s.preventivi.filter((p) => p.id !== id) })),
      addRigaPreventivo: (preventivoId, riga) =>
        set((s) => ({
          preventivi: s.preventivi.map((p) =>
            p.id === preventivoId
              ? {
                  ...p,
                  dataModifica: new Date().toISOString(),
                  righe: [...p.righe, { id: nanoid(), listinoId: riga.listinoId, descrizione: riga.descrizione, prodotti: [] }],
                }
              : p,
          ),
        })),
      updateRigaPreventivo: (preventivoId, rigaId, patch) =>
        set((s) => ({
          preventivi: s.preventivi.map((p) =>
            p.id === preventivoId
              ? {
                  ...p,
                  dataModifica: new Date().toISOString(),
                  righe: p.righe.map((r) => (r.id === rigaId ? { ...r, ...patch } : r)),
                }
              : p,
          ),
        })),
      deleteRigaPreventivo: (preventivoId, rigaId) =>
        set((s) => ({
          preventivi: s.preventivi.map((p) =>
            p.id === preventivoId
              ? { ...p, dataModifica: new Date().toISOString(), righe: p.righe.filter((r) => r.id !== rigaId) }
              : p,
          ),
        })),

      addVendita: (v) => {
        const codice = get().nextCode('VEN')
        set((s) => ({ vendite: [...s.vendite, { ...v, id: nanoid(), codice }] }))
      },
      updateVendita: (id, patch) =>
        set((s) => ({ vendite: s.vendite.map((v) => (v.id === id ? { ...v, ...patch } : v)) })),
      deleteVendita: (id) => set((s) => ({ vendite: s.vendite.filter((v) => v.id !== id) })),

      addOrdineFornitore: (o) => {
        const codice = get().nextCode('ORF')
        set((s) => ({ ordiniFornitore: [...s.ordiniFornitore, { ...o, id: nanoid(), codice }] }))
      },
      updateOrdineFornitore: (id, patch) =>
        set((s) => ({ ordiniFornitore: s.ordiniFornitore.map((o) => (o.id === id ? { ...o, ...patch } : o)) })),
      deleteOrdineFornitore: (id) => set((s) => ({ ordiniFornitore: s.ordiniFornitore.filter((o) => o.id !== id) })),

      addBolla: (b) => {
        const codice = get().nextCode('BOL')
        set((s) => ({ bolle: [...s.bolle, { ...b, id: nanoid(), codice }] }))
      },
      updateBolla: (id, patch) =>
        set((s) => ({ bolle: s.bolle.map((b) => (b.id === id ? { ...b, ...patch } : b)) })),
      deleteBolla: (id) => set((s) => ({ bolle: s.bolle.filter((b) => b.id !== id) })),

      addOrdineGenerico: (o) => {
        const codice = get().nextCode('ORD')
        set((s) => ({ ordiniGenerici: [...s.ordiniGenerici, { ...o, id: nanoid(), codice }] }))
      },
      updateOrdineGenerico: (id, patch) =>
        set((s) => ({ ordiniGenerici: s.ordiniGenerici.map((o) => (o.id === id ? { ...o, ...patch } : o)) })),
      deleteOrdineGenerico: (id) => set((s) => ({ ordiniGenerici: s.ordiniGenerici.filter((o) => o.id !== id) })),

      addAllegato: (a) =>
        set((s) => ({ allegati: [...s.allegati, { ...a, id: nanoid(), dataCaricamento: new Date().toISOString() }] })),
      deleteAllegato: (id) => set((s) => ({ allegati: s.allegati.filter((a) => a.id !== id) })),

      updateSettings: (patch) =>
        set((s) => ({
          settings: {
            ...s.settings,
            ...patch,
            azienda: { ...s.settings.azienda, ...(patch.azienda ?? {}) },
          },
        })),
    }),
    { name: 'gsg-crm-storage' },
  ),
)
