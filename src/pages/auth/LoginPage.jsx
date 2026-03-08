import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Button, Input, Alert } from '../../components/ui'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(form)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Email atau password salah.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-stone-50 font-sans">
      {/* Left panel */}
      <div className="w-[440px] min-h-screen bg-stone-900 relative flex flex-col justify-center px-16 overflow-hidden shrink-0">
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber-600/7 pointer-events-none" />
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-amber-600/5 pointer-events-none" />
        <div className="relative z-10">
          <h1 className="font-serif text-5xl font-light text-amber-50 leading-[1.1] tracking-tight">
            Buku<br />
            <em className="italic text-amber-400">Tamu</em>
          </h1>
          <p className="mt-5 text-sm text-stone-500 leading-relaxed">
            Sistem manajemen buku tamu yang elegan. Kelola kunjungan tamu dengan mudah dan terstruktur.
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
            Selamat Datang
          </h2>
          <p className="text-[13.5px] text-stone-400 mb-9">
            Masuk ke panel administrasi Anda
          </p>

          {error && <Alert type="error">{error}</Alert>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
              placeholder="••••••••"
              value={form.password}
              onChange={set('password')}
              required
            />
            <Button variant="gold" size="lg" className="w-full justify-center mt-1" loading={loading}>
              Masuk
            </Button>
          </form>

          <p className="mt-6 text-center text-[13px] text-stone-400">
            Belum punya akun?{' '}
            <Link to="/register" className="text-amber-600 font-medium hover:underline">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
