import type { PropsWithChildren } from 'react'
import { NavLink } from 'react-router-dom'
import {
  IconBook,
  IconClipboard,
  IconFileText,
  IconGear,
  IconPaperclip,
  IconTag,
  IconTruck,
  IconUsers,
  IconCart,
  IconBox,
} from './ui/icons'
import { useStore } from '../store/useStore'

const mainNav = [
  { to: '/clienti', label: 'Anagrafica Clienti', icon: IconUsers },
  { to: '/fornitori', label: 'Anagrafica Fornitori', icon: IconTruck },
  { to: '/preventivi', label: 'Preventivi', icon: IconFileText },
  { to: '/vendite', label: 'Vendite', icon: IconCart },
  { to: '/ordini-fornitori', label: 'Ordini Fornitori', icon: IconBox },
  { to: '/bolle', label: 'Bolle Accompagno', icon: IconClipboard },
]

const secondaryNav = [
  { to: '/condizioni', label: 'Condizioni', icon: IconTag },
  { to: '/listini', label: 'Listini', icon: IconBook },
  { to: '/ordini', label: 'Ordini', icon: IconClipboard },
  { to: '/allegati', label: 'Allegati', icon: IconPaperclip },
]

export function Layout({ children }: PropsWithChildren) {
  const azienda = useStore((s) => s.settings.azienda)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-100">
      <aside className="flex w-60 shrink-0 flex-col border-r border-gray-200 bg-white">
        <div className="flex items-center gap-2 border-b border-gray-200 px-4 py-4">
          {azienda.logoDataUrl ? (
            <img src={azienda.logoDataUrl} alt="logo" className="h-9 w-9 rounded object-contain" />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
              GSG
            </div>
          )}
          <div>
            <div className="text-sm font-semibold text-gray-800">{azienda.ragioneSociale || 'GSG Design'}</div>
            <div className="text-xs text-gray-400">CRM Arredamento</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-3">
          {mainNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-gray-200 px-2 py-3">
          <NavLink
            to="/impostazioni"
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <IconGear />
            Impostazioni
          </NavLink>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-2.5">
          <nav className="flex items-center gap-1">
            {secondaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-brand-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <item.icon width={15} height={15} />
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="text-xs text-gray-400">{azienda.ragioneSociale || 'GSG Design'}</div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
