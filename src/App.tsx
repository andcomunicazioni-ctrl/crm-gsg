import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import ClientiListPage from './pages/clienti/ClientiListPage'
import ClienteFormPage from './pages/clienti/ClienteFormPage'
import FornitoriListPage from './pages/fornitori/FornitoriListPage'
import FornitoreFormPage from './pages/fornitori/FornitoreFormPage'
import CondizioniPage from './pages/condizioni/CondizioniPage'
import ListiniPage from './pages/listini/ListiniPage'
import ListinoArticoliPage from './pages/listini/ListinoArticoliPage'
import OrdiniGenericiPage from './pages/ordini/OrdiniGenericiPage'
import AllegatiPage from './pages/allegati/AllegatiPage'
import PreventiviListPage from './pages/preventivi/PreventiviListPage'
import PreventivoDetailPage from './pages/preventivi/PreventivoDetailPage'
import VenditePage from './pages/vendite/VenditePage'
import OrdiniFornitoriPage from './pages/ordiniFornitori/OrdiniFornitoriPage'
import BollePage from './pages/bolle/BollePage'
import ImpostazioniPage from './pages/impostazioni/ImpostazioniPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/clienti" replace />} />

        <Route path="/clienti" element={<ClientiListPage />} />
        <Route path="/clienti/nuovo" element={<ClienteFormPage />} />
        <Route path="/clienti/:id" element={<ClienteFormPage />} />

        <Route path="/fornitori" element={<FornitoriListPage />} />
        <Route path="/fornitori/nuovo" element={<FornitoreFormPage />} />
        <Route path="/fornitori/:id" element={<FornitoreFormPage />} />

        <Route path="/condizioni" element={<CondizioniPage />} />
        <Route path="/listini" element={<ListiniPage />} />
        <Route path="/listini/:id/articoli" element={<ListinoArticoliPage />} />
        <Route path="/ordini" element={<OrdiniGenericiPage />} />
        <Route path="/allegati" element={<AllegatiPage />} />

        <Route path="/preventivi" element={<PreventiviListPage />} />
        <Route path="/preventivi/:id" element={<PreventivoDetailPage />} />

        <Route path="/vendite" element={<VenditePage />} />
        <Route path="/ordini-fornitori" element={<OrdiniFornitoriPage />} />
        <Route path="/bolle" element={<BollePage />} />

        <Route path="/impostazioni" element={<ImpostazioniPage />} />

        <Route path="*" element={<Navigate to="/clienti" replace />} />
      </Routes>
    </Layout>
  )
}
