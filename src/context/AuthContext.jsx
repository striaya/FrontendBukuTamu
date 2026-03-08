import { createContext, useContext, useState } from 'react'
import { authService } from '../api/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('gb_token'))
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gb_user')) } catch { return null }
  })

  const login = async (credentials) => {
    const res = await authService.login(credentials)
    const { token, user } = res.data
    localStorage.setItem('gb_token', token)
    localStorage.setItem('gb_user', JSON.stringify(user))
    setToken(token)
    setUser(user)
  }

  const register = async (data) => {
    await authService.register(data)
    await login({ email: data.email, password: data.password })
  }

  const logout = async () => {
    try { await authService.logout() } catch {}
    localStorage.removeItem('gb_token')
    localStorage.removeItem('gb_user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
