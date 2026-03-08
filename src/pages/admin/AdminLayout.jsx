import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'

const pageMeta = {
  '/admin/dashboard': { title: 'Dashboard', subtitle: 'Ringkasan data buku tamu' },
  '/admin/guests': { title: 'Data Tamu', subtitle: 'Kelola seluruh data kunjungan tamu' },
  '/admin/categories': { title: 'Kategori', subtitle: 'Kelola kategori kunjungan' },
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  const meta = pageMeta[pathname] || { title: 'Admin', subtitle: '' }

  return (
    <div className="flex h-screen overflow-hidden bg-stone-50 font-sans">
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-stone-200 px-9 py-5 flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-serif text-[28px] font-semibold text-stone-800 tracking-tight leading-none">
              {meta.title}
            </h2>
            {meta.subtitle && (
              <p className="text-[13px] text-stone-400 mt-1">{meta.subtitle}</p>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-9">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
