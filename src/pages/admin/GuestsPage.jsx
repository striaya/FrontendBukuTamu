import { useCallback, useEffect, useState } from 'react'
import { guestService } from '../../api/guest'
import { categoryService } from '../../api/category'
import GuestModal from '../../components/GuestModal'
import {
  Button, StatusBadge, Modal, Spinner, EmptyState,
  PlusIcon, EditIcon, TrashIcon, EyeIcon, SearchIcon,
} from '../../components/ui'

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'pending', label: 'Menunggu' },
  { key: 'approved', label: 'Disetujui' },
  { key: 'rejected', label: 'Ditolak' },
]

export default function GuestsPage() {
  const [guests, setGuests] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)   
  const [viewGuest, setViewGuest] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const load = useCallback(async () => {
    setLoading(true)
    const [gr, cr] = await Promise.all([guestService.getAll(), categoryService.getAll()])
    setGuests(gr.data)
    setCategories(cr.data)
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus data tamu ini?')) return
    await guestService.delete(id)
    load()
  }

  const filtered = guests.filter((g) => {
    const q = search.toLowerCase()
    const matchSearch = g.name.toLowerCase().includes(q) || (g.email || '').toLowerCase().includes(q)
    const matchFilter = filter === 'all' || g.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div>
      <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between gap-4 flex-wrap">
          <h3 className="font-serif text-xl font-semibold text-stone-800">Data Tamu</h3>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Filter tabs */}
            <div className="flex gap-1 bg-stone-100 p-1 rounded-lg">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                    filter === f.key
                      ? 'bg-white text-stone-800 shadow-sm'
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">
                <SearchIcon className="w-3.5 h-3.5" />
              </span>
              <input
                className="pl-8 pr-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-700 w-48 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/15 transition-all"
                placeholder="Cari tamu..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Button variant="gold" size="sm" onClick={() => setModal('add')}>
              <PlusIcon className="w-3.5 h-3.5" /> Tambah
            </Button>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-16 gap-3 text-stone-400">
            <Spinner /> <span className="text-sm">Memuat...</span>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-amber-50/50">
                {['Nama', 'Email / Telepon', 'Kategori', 'Kunjungan', 'Status', 'Aksi'].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-[10.5px] font-medium uppercase tracking-widest text-stone-400 border-b border-stone-100">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState message="Tidak ada data tamu ditemukan" />
                  </td>
                </tr>
              ) : (
                filtered.map((g) => (
                  <tr key={g.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-medium text-stone-800 border-b border-stone-50">
                      {g.name}
                    </td>
                    <td className="px-5 py-3.5 border-b border-stone-50">
                      {g.email && <div className="text-xs text-stone-500">{g.email}</div>}
                      {g.phone && <div className="text-xs text-stone-500">{g.phone}</div>}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-stone-500 border-b border-stone-50">
                      {g.category?.name || '—'}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-stone-500 border-b border-stone-50">
                      {g.visit_date
                        ? new Date(g.visit_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                        : '—'}
                    </td>
                    <td className="px-5 py-3.5 border-b border-stone-50">
                      <StatusBadge status={g.status} />
                    </td>
                    <td className="px-5 py-3.5 border-b border-stone-50">
                      <div className="flex gap-1.5">
                        <Button variant="outline" size="sm" onClick={() => setViewGuest(g)}>
                          <EyeIcon className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setModal(g)}>
                          <EditIcon className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="danger" size="sm" onClick={() => handleDelete(g.id)}>
                          <TrashIcon className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit Modal */}
      {(modal === 'add' || (modal && modal.id)) && (
        <GuestModal
          guest={modal === 'add' ? null : modal}
          categories={categories}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load() }}
        />
      )}

      {/* Detail Modal */}
      {viewGuest && (
        <Modal
          title="Detail Tamu"
          onClose={() => setViewGuest(null)}
          footer={<Button variant="outline" onClick={() => setViewGuest(null)}>Tutup</Button>}
        >
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            {[
              ['Nama', viewGuest.name],
              ['Email', viewGuest.email || '—'],
              ['Telepon', viewGuest.phone || '—'],
              ['Alamat', viewGuest.address || '—'],
              ['Kategori', viewGuest.category?.name || '—'],
              ['Tanggal Kunjungan', viewGuest.visit_date
                ? new Date(viewGuest.visit_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                : '—'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[10.5px] uppercase tracking-widest text-stone-400 font-medium mb-1">{label}</p>
                <p className="text-sm text-stone-800">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <p className="text-[10.5px] uppercase tracking-widest text-stone-400 font-medium mb-1">Pesan</p>
            <p className="text-sm text-stone-800 leading-relaxed">{viewGuest.message}</p>
          </div>
          <div className="mt-4">
            <p className="text-[10.5px] uppercase tracking-widest text-stone-400 font-medium mb-2">Status</p>
            <StatusBadge status={viewGuest.status} />
          </div>
        </Modal>
      )}
    </div>
  )
}
