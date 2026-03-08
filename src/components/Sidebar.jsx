import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogOutIcon } from './ui'

const navItems = [
  {
    to: '/admin/dashboard',
    label: 'Dashboard',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <rect x="3" y="3" width="7" height="7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="14" y="3" width="7" height="7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="14" y="14" width="7" height="7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="14" width="7" height="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/admin/guests',
    label: 'Data Tamu',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
  {
    to: '/admin/categories',
    label: 'Kategori',
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
]

export default function Sidebar() {
  const { user, logout } = useAuth()

  return (
    <aside className="w-[260px] min-w-[260px] bg-stone-900 flex flex-col relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-amber-600/5 pointer-events-none" />

      {/* Brand */}
      <div className="px-7 pt-9 pb-7 border-b border-white/5">
        <h1 className="font-serif text-2xl font-semibold text-amber-50 tracking-tight leading-tight">
          Buku Tamu
        </h1>
        <span className="block mt-1 text-[11px] font-light tracking-[0.14em] uppercase text-stone-500">
          Panel Administrasi
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-5">
        <p className="px-7 pt-3 pb-2 text-[10px] font-medium tracking-[0.14em] uppercase text-stone-600">
          Menu
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-7 py-2.5 text-[13.5px] transition-all border-l-2 ${
                isActive
                  ? 'text-amber-400 bg-amber-600/10 border-amber-500'
                  : 'text-stone-400 border-transparent hover:text-amber-50 hover:bg-white/5'
              }`
            }
          >
            <span className="opacity-80">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-5 py-5 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
          <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-stone-900 text-xs font-semibold shrink-0">
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-amber-50 truncate">{user?.name || 'Admin'}</p>
            <p className="text-[11px] text-stone-500">Administrator</p>
          </div>
          <button
            onClick={logout}
            title="Keluar"
            className="p-1.5 rounded-lg text-stone-500 hover:text-red-400 transition-colors"
          >
            <LogOutIcon />
          </button>
        </div>
      </div>
    </aside>
  )
}
