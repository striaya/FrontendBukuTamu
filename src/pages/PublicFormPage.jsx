import { useEffect, useState } from 'react'
import { categoryService } from '../api/category'
import { guestService } from '../api/guest'
import { Button, Input, Textarea, Select, Alert, Spinner, CheckIcon } from '../components/ui'

export default function PublicFormPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', address: '', message: '', category_id: '', visit_date: '',
  })
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    categoryService.getAll().then((res) => setCategories(res.data)).catch(() => {})
  }, [])

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await guestService.create(form)
      setSuccess(true)
    } catch (err) {
      const msgs = err.response?.data?.errors
        ? Object.values(err.response.data.errors).flat().join(', ')
        : err.response?.data?.message || 'Terjadi kesalahan'
      setError(msgs)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setSuccess(false)
    setForm({ name: '', email: '', phone: '', address: '', message: '', category_id: '', visit_date: '' })
  }

  if (success) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6 font-sans">
        <div className="bg-white rounded-2xl shadow-xl p-14 w-full max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
            <CheckIcon className="w-7 h-7 text-emerald-600" />
          </div>
          <h2 className="font-serif text-3xl font-semibold text-stone-800">Terima Kasih!</h2>
          <p className="mt-3 text-stone-400 text-sm leading-relaxed">
            Data kunjungan Anda telah berhasil tercatat.<br />
            Kami akan segera memproses permohonan kunjungan Anda.
          </p>
          <Button variant="gold" className="mt-8 w-full justify-center" onClick={reset}>
            Isi Form Lagi
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center py-12 px-5 font-sans">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl overflow-hidden">
        {/* Header */}
        <div className="bg-stone-900 px-10 py-10 text-center relative overflow-hidden">
          <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-amber-600/8" />
          <div className="absolute -top-8 -left-8 w-28 h-28 rounded-full bg-amber-600/5" />
          <div className="relative z-10">
            <h1 className="font-serif text-4xl font-semibold text-amber-50 leading-tight">Buku Tamu</h1>
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-amber-600/30" />
              <div className="w-4 h-4 rounded-full border border-amber-500 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              </div>
              <div className="flex-1 h-px bg-amber-600/30" />
            </div>
            <p className="text-stone-400 text-sm">Silakan isi formulir berikut untuk mencatat kunjungan Anda</p>
          </div>
        </div>

        {/* Form */}
        <div className="px-10 py-8">
          {error && <Alert type="error">{error}</Alert>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Nama Lengkap" value={form.name} onChange={set('name')} placeholder="Nama Anda" required />
              <Input label="Nomor Telepon" value={form.phone} onChange={set('phone')} placeholder="08xxxxxxxxxx" required />
            </div>
            <Input label="Email" type="email" value={form.email} onChange={set('email')} placeholder="email@example.com (opsional)" />
            <Input label="Alamat" value={form.address} onChange={set('address')} placeholder="Alamat lengkap Anda" />
            <div className="grid grid-cols-2 gap-4">
              <Select label="Kategori Kunjungan" value={form.category_id} onChange={set('category_id')} required>
                <option value="">Pilih Kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </Select>
              <Input label="Tanggal Kunjungan" type="date" value={form.visit_date} onChange={set('visit_date')} required />
            </div>
            <Textarea label="Pesan / Keperluan" value={form.message} onChange={set('message')} placeholder="Ceritakan tujuan kunjungan Anda..." required />

            <Button variant="gold" size="lg" className="w-full justify-center mt-2" loading={loading}>
              Kirim Data Kunjungan
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
