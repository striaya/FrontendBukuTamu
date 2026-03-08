import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Button, Input, Alert } from '../../components/ui'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await register(form)
      navigate('/admin/dashboard')
    } catch (err) {
      const msgs = err.response?.data?.errors
        ? Object.values(err.response.data.errors).flat().join(', ')
        : err.response?.data?.message || 'Pendaftaran gagal.'
      setError(msgs)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-stone-50 font-sans">
      {/* Left panel */}
      <div className="w-[440px] min-h-screen bg-stone-900 relative flex flex-col justify-center px-16 overflow-hidden shrink-0">
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber-600/7 pointer-events-none" />
        <div className="relative z-10">
          <h1 className="font-serif text-5xl font-light text-amber-50 leading-[1.1] tracking-tight">
            Daftar<br />
            <em className="italic text-amber-400">Admin</em>
          </h1>
          <p className="mt-5 text-sm text-stone-500 leading-relaxed">
            Buat akun untuk mengelola seluruh data buku tamu Anda dengan mudah dan terstruktur.
          </p>
          <div className="mt-12 flex items-center gap-3">
            <div className="flex-1 h-px bg-amber-600/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <div className="flex-1 h-px bg-amber-600/30" />
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-16">
        <div className="w-full max-w-[400px]">
          <h2 className="font-serif text-[34px] font-semibold text-stone-800 mb-2">
            Buat Akun
          </h2>
          <p className="text-[13.5px] text-stone-400 mb-9">
            Isi data di bawah untuk mendaftar sebagai admin
          </p>

          {error && <Alert type="error">{error}</Alert>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              label="Nama Lengkap"
              type="text"
              placeholder="Nama Anda"
              value={form.name}
              onChange={set('name')}
              required
            />
            <Input
              label="Alamat Email"
              type="email"
              placeholder="admin@example.com"
              value={form.email}
              onChange={set('email')}
              required
            />
            <Input
              label="Kata Sandi"
              type="password"
              placeholder="Min. 6 karakter"
              value={form.password}
              onChange={set('password')}
              minLength={6}
              required
            />
            <Button variant="gold" size="lg" className="w-full justify-center mt-1" loading={loading}>
              Daftar
            </Button>
          </form>

          <p className="mt-6 text-center text-[13px] text-stone-400">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-amber-600 font-medium hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
