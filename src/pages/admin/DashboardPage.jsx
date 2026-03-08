import { useEffect, useState } from 'react'
import { guestService } from '../../api/guest'
import { categoryService } from '../../api/category'
import { StatusBadge, Spinner } from '../../components/ui'

function StatCard({ label, value, icon, color = 'amber' }) {
  const colors = {
    amber: 'bg-amber-50 text-amber-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    red: 'bg-red-50 text-red-500',
    stone: 'bg-stone-100 text-stone-600',
  }
  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 relative overflow-hidden">
      <div className="absolute -bottom-5 -right-5 w-20 h-20 rounded-full bg-stone-50" />
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colors[color]}`}>
        {icon}
      </div>
      <div className="font-serif text-4xl font-semibold text-stone-800 leading-none">{value}</div>
      <div className="text-xs text-stone-400 mt-1.5 tracking-wide">{label}</div>
    </div>
  )
}

export default function DashboardPage() {
  const [guests, setGuests] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([guestService.getAll(), categoryService.getAll()])
      .then(([gr, cr]) => {
        setGuests(gr.data)
        setCategories(cr.data)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 gap-3 text-stone-400">
        <Spinner /> <span className="text-sm">Memuat data...</span>
      </div>
    )
  }

  const pending = guests.filter((g) => g.status === 'pending').length
  const approved = guests.filter((g) => g.status === 'approved').length

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        <StatCard
          label="Total Tamu"
          value={guests.length}
          color="amber"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
            </svg>
          }
        />
        <StatCard
          label="Menunggu Persetujuan"
          value={pending}
          color="stone"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
          }
        />
        <StatCard
          label="Disetujui"
          value={approved}
          color="emerald"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          }
        />
        <StatCard
          label="Kategori Aktif"
          value={categories.length}
          color="amber"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
              <line x1="7" y1="7" x2="7.01" y2="7" />
            </svg>
          }
        />
      </div>

      {/* Recent Guests */}
      <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-stone-100">
          <h3 className="font-serif text-xl font-semibold text-stone-800">Tamu Terbaru</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-amber-50/60">
              {['Nama', 'Kategori', 'Tanggal Kunjungan', 'Status'].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-[10.5px] font-medium uppercase tracking-widest text-stone-400 border-b border-stone-100">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {guests.slice(0, 6).map((g) => (
              <tr key={g.id} className="hover:bg-stone-50 transition-colors">
                <td className="px-5 py-3.5 text-sm font-medium text-stone-800 border-b border-stone-50">{g.name}</td>
                <td className="px-5 py-3.5 text-sm text-stone-500 border-b border-stone-50">{g.category?.name || '—'}</td>
                <td className="px-5 py-3.5 text-sm text-stone-500 border-b border-stone-50">
                  {g.visit_date ? new Date(g.visit_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'}
                </td>
                <td className="px-5 py-3.5 border-b border-stone-50">
                  <StatusBadge status={g.status} />
                </td>
              </tr>
            ))}
            {guests.length === 0 && (
              <tr>
                <td colSpan={4} className="px-5 py-12 text-center text-sm text-stone-400">
                  Belum ada data tamu
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
