import { useCallback, useEffect, useState } from 'react'
import { categoryService } from '../../api/category'
import {
  Button, Modal, Input, Textarea, Alert, Spinner, EmptyState,
  PlusIcon, EditIcon, TrashIcon,
} from '../../components/ui'

function CategoryModal({ category, onClose, onSaved }) {
  const isEdit = !!category
  const [form, setForm] = useState({ name: category?.name || '', description: category?.description || '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e?.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (isEdit) await categoryService.update(category.id, form)
      else await categoryService.create(form)
      onSaved()
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      title={isEdit ? 'Edit Kategori' : 'Tambah Kategori'}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button variant="gold" loading={loading} onClick={handleSubmit}>
            {isEdit ? 'Simpan' : 'Tambah'}
          </Button>
        </>
      }
    >
      {error && <Alert type="error">{error}</Alert>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input label="Nama Kategori" value={form.name} onChange={set('name')} required />
        <Textarea
          label="Deskripsi"
          value={form.description}
          onChange={set('description')}
          placeholder="(opsional)"
          className="min-h-[80px]"
        />
      </form>
    </Modal>
  )
}

export default function CategoriesPage() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    const res = await categoryService.getAll()
    setCats(res.data)
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus kategori ini?')) return
    await categoryService.delete(id)
    load()
  }

  return (
    <div>
      <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-stone-800">Kategori</h3>
          <Button variant="gold" size="sm" onClick={() => setModal('add')}>
            <PlusIcon className="w-3.5 h-3.5" /> Tambah
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16 gap-3 text-stone-400">
            <Spinner /> <span className="text-sm">Memuat...</span>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-amber-50/50">
                {['ID', 'Nama', 'Deskripsi', 'Dibuat', 'Aksi'].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-[10.5px] font-medium uppercase tracking-widest text-stone-400 border-b border-stone-100">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cats.length === 0 ? (
                <tr>
                  <td colSpan={5}><EmptyState message="Belum ada kategori" /></td>
                </tr>
              ) : cats.map((c) => (
                <tr key={c.id} className="hover:bg-stone-50 transition-colors">
                  <td className="px-5 py-3.5 text-sm text-stone-400 border-b border-stone-50">{c.id}</td>
                  <td className="px-5 py-3.5 text-sm font-medium text-stone-800 border-b border-stone-50">{c.name}</td>
                  <td className="px-5 py-3.5 text-sm text-stone-500 border-b border-stone-50 max-w-xs truncate">{c.description || '—'}</td>
                  <td className="px-5 py-3.5 text-xs text-stone-400 border-b border-stone-50">
                    {new Date(c.created_at).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-5 py-3.5 border-b border-stone-50">
                    <div className="flex gap-1.5">
                      <Button variant="outline" size="sm" onClick={() => setModal(c)}>
                        <EditIcon className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(c.id)}>
                        <TrashIcon className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {(modal === 'add' || (modal && modal.id)) && (
        <CategoryModal
          category={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load() }}
        />
      )}
    </div>
  )
}
