export type SiNo = boolean

export interface Indirizzo {
  indirizzo: string
  cap: string
  citta: string
  provincia: string
  nazione?: string
}

export interface DatiConsegna {
  piano: string
  ballatoio: string
  tipoPavimento: string
  strada: string
  ascensore: SiNo
  montacarichi: SiNo
  parcheggioPertinenza: SiNo
  zonaPedonale: SiNo
  zonaZtl: SiNo
  zoccoletto: string
  infoConsegna: string
}

export interface Cliente {
  id: string
  codice: string // CLI-xxxx
  cognome: string
  nome: string
  codiceFiscale: string
  partitaIva: string
  email: string
  pec: string
  iban: string
  codiceSdi: string
  telefono: string
  indirizzo: Indirizzo
  consegna: DatiConsegna
  createdAt: string
  updatedAt: string
}

export interface Fornitore {
  id: string
  codice: string // FOR-xxxx
  ragioneSociale: string
  codiceFiscale: string
  partitaIva: string
  email: string
  pec: string
  iban: string
  codiceSdi: string
  telefono: string
  indirizzo: Indirizzo
  createdAt: string
  updatedAt: string
}

export type ModalitaListino = 'MANUALE' | 'CAD' | 'NEXT'

export interface ArticoloListino {
  id: string
  codiceArticolo: string
  codiceModello: string
  tipoArticolo: string
  descrizione: string
  prezzoListino: number
  prezzoVendita: number
  note: string
}

export interface Listino {
  id: string
  codice: string // NE-xxxx
  descrizione: string
  fornitoreId: string
  modalita: ModalitaListino
  manuale: boolean
  daListino: boolean
  articoli: ArticoloListino[]
  createdAt: string
  updatedAt: string
}

export interface Condizione {
  id: string
  descrizione: string
  scontoAcquisto: number
  scontoAcquistoExtra: number
  scontoAcquistoOver: number
  listinoId: string | null
  createdAt: string
}

export interface VoceIva {
  id: string
  descrizione: string
  aliquota: number
}

export interface ProdottoPreventivo {
  id: string
  codiceArticolo: string
  codiceModello: string
  tipoArticolo: string
  descrizione: string
  prezzoListino: number
  prezzoVendita: number
  note: string
}

export interface PreventivoRiga {
  id: string
  listinoId: string
  descrizione: string
  prodotti: ProdottoPreventivo[]
}

export interface Preventivo {
  id: string
  codice: string // PRE-xxxx
  clienteId: string
  ivaId: string | null
  descrizione: string
  dataCreazione: string
  dataModifica: string
  dataConsegna: string | null
  rilievo: boolean
  ivaApplicata: boolean
  indirizzoConsegnaCoincide: boolean
  righe: PreventivoRiga[]
}

export interface Vendita {
  id: string
  codice: string
  clienteId: string
  preventivoId: string | null
  descrizione: string
  data: string
  importo: number
  stato: 'In lavorazione' | 'Confermata' | 'Consegnata' | 'Annullata'
}

export interface OrdineFornitore {
  id: string
  codice: string
  fornitoreId: string
  listinoId: string | null
  descrizione: string
  data: string
  importo: number
  stato: 'Bozza' | 'Inviato' | 'Confermato' | 'Ricevuto'
}

export interface BollaAccompagno {
  id: string
  codice: string
  clienteId: string
  venditaId: string | null
  data: string
  causale: string
  numeroColli: number
  note: string
}

export interface OrdineGenerico {
  id: string
  codice: string
  riferimento: string
  data: string
  stato: 'Aperto' | 'Chiuso'
  note: string
}

export interface Allegato {
  id: string
  nome: string
  tipo: string
  dimensione: number
  dataCaricamento: string
  dataUrl: string
}

export interface AziendaAnagrafica {
  ragioneSociale: string
  indirizzo: string
  cap: string
  citta: string
  provincia: string
  partitaIva: string
  codiceFiscale: string
  telefono: string
  email: string
  pec: string
  iban: string
  logoDataUrl: string
}

export interface AppSettings {
  fontFamily: string
  fontSize: number
  layoutColor: string
  azienda: AziendaAnagrafica
}
