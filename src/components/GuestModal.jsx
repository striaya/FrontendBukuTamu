import { useState } from 'react'
import { Modal, Button, Input, Textarea, Select, Alert } from '../components/ui'
import { guestService } from '../api/guest'

export default function GuestModal({ guest, categories, onClose, onSaved }) {
  const isEdit = !!guest
  const [form, setForm] = useState({
    name: guest?.name || '',
    email: guest?.email || '',
    phone: guest?.phone || '',
    address: guest?.address || '',
    message: guest?.message || '',
    category_id: guest?.category_id || '',
    status: guest?.status || 'pending',
    visit_date: guest?.visit_date || '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e?.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (isEdit) await guestService.update(guest.id, form)
      else await guestService.create(form)
      onSaved()
    } catch (err) {
      const msgs = err.response?.data?.errors
        ? Object.values(err.response.data.errors).flat().join(', ')
        : err.response?.data?.message || 'Terjadi kesalahan'
      setError(msgs)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      title={isEdit ? 'Edit Data Tamu' : 'Tambah Tamu Baru'}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button variant="gold" loading={loading} onClick={handleSubmit}>
            {isEdit ? 'Simpan Perubahan' : 'Tambah Tamu'}
          </Button>
        </>
      }
    >
      {error && <Alert type="error">{error}</Alert>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Nama Lengkap" value={form.name} onChange={set('name')} required />
          <Input label="Nomor Telepon" value={form.phone} onChange={set('phone')} placeholder="08xxxxxxxxxx" required />
        </div>
        <Input label="Email" type="email" value={form.email} onChange={set('email')} placeholder="(opsional)" />
        <Input label="Alamat" value={form.address} onChange={set('address')} />
        <div className="grid grid-cols-2 gap-4">
          <Select label="Kategori" value={form.category_id} onChange={set('category_id')} required>
            <option value="">Pilih Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </Select>
          <Input label="Tanggal Kunjungan" type="date" value={form.visit_date} onChange={set('visit_date')} required />
        </div>
        {isEdit && (
          <Select label="Status" value={form.status} onChange={set('status')}>
            <option value="pending">Menunggu</option>
            <option value="approved">Disetujui</option>
            <option value="rejected">Ditolak</option>
          </Select>
        )}
        <Textarea label="Pesan / Keperluan" value={form.message} onChange={set('message')} required />
      </form>
    </Modal>
  )
}
