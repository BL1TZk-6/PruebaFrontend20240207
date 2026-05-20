import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
//LOGIN SACADO DE UN COMPONENTE GRATUITO DE TAILWIND (Se puede verificar en sus componentes xd, solo lo adapte)
const users = [
  {
    id: 1,
    email: 'Doakes@gmail.com',
    username: 'doakeshd',
    password: 'surprise'
  },
  {
    id: 2,
    email: 'dexter@gmail.com',
    username: 'dex091',
    password: 'IhaveABrother'
  },
  {
    id: 3,
    email: 'Brian@gmail.com',
    username: 'brianMoser',
    password: 'MissMe?'
  }
]

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('fake_token') || sessionStorage.getItem('fake_token')
    if (token) {
      navigate('/home')
    }
  }, [navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Por favor completa email y contraseña.')
      return
    }

    setLoading(true)

    try {
      const user = users.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
      )

      if (!user) {
        throw new Error('Email o contraseña incorrectos.')
      }

      const token = `token-${user.id}-${Date.now()}`
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('fake_token', token)
      storage.setItem('fake_user', user.username)
      storage.setItem('fake_email', user.email)

      navigate('/home')
    } catch (error_) {
      setError(error_.message || 'Error al iniciar sesión. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-950 px-6 py-12 lg:px-8">
  <div className="sm:mx-auto sm:w-full sm:max-w-sm">
    <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-slate-100">
      Inicia sesión en tu cuenta
    </h2>
  </div>

  <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-green-300">
          Correo electrónico
        </label>
        <div className="mt-2">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="usuario@dominio.com"
            className="block w-full rounded-md bg-slate-900 px-3 py-1.5 text-base text-slate-100 outline-1 -outline-offset-1 outline-slate-800 placeholder:text-slate-600 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm"
          />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium text-green-300">
            Contraseña
          </label>
        </div>
        <div className="mt-2">
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="********"
            className="block w-full rounded-md bg-slate-900 px-3 py-1.5 text-base text-slate-100 outline-1 -outline-offset-1 outline-slate-800 placeholder:text-slate-600 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-red-500/20 bg-red-500/5 px-3 py-2 text-sm text-red-400" role="alert" aria-live="polite">
          {error}
        </div>
      )}
      <div>
        <button
          type="submit"
          disabled={loading}
          className="flex w-full justify-center rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-600 transition"
        >
          {loading ? 'Ingresando...' : 'Iniciar sesión'}
        </button>
      </div>
    </form>
  </div>
</div>
  )
}

export default Login