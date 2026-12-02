import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  House,
  Users,
  Motorbike,
  Wrench,
  Package,
  ChartNoAxesCombined,
  ClipboardList,
  PanelLeft,
} from 'lucide-react'

const links = [
  { nome: 'Home', rota: '/', icone: House },
  {
    nome: 'Ordens de serviço',
    rota: '/ordens-servico',
    icone: ClipboardList,
  },
  { nome: 'Clientes', rota: '/clientes', icone: Users },
  { nome: 'Veículos', rota: '/veiculos', icone: Motorbike },
  { nome: 'Serviços', rota: '/servicos', icone: Wrench },
  { nome: 'Peças', rota: '/pecas', icone: Package },
  { nome: 'Relatórios', rota: '/relatorios', icone: ChartNoAxesCombined },
]

export function Sidebar() {
  const [aberta, setAberta] = useState(true)

  return (
    <aside
      className={`${aberta ? 'w-48' : 'w-12'} shrink-0 overflow-x-hidden bg-surface transition-[width] duration-200`}
    >
      <button
        onClick={() => setAberta(!aberta)}
        aria-label={aberta ? 'Recolher menu' : 'Expandir menu'}
        className="cursor-pointer p-3 text-muted transition-colors hover:bg-card hover:text-foreground"
      >
        <PanelLeft />
      </button>

      <nav className="flex flex-col gap-2">
        {links.map(({ nome, rota, icone: Icone }) => (
          <NavLink
            key={rota}
            to={rota}
            title={nome}
            className={({ isActive }) =>
              `flex h-12 items-center gap-3 px-3 ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-muted hover:bg-card hover:text-foreground'
              }`
            }
          >
            <Icone size={22} className="shrink-0" />
            {aberta && <span className="whitespace-nowrap">{nome}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
