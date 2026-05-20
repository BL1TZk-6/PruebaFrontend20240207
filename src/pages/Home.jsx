
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import Nav from '../components/Nav' 
const Home = () => {
  const navigate = useNavigate() 
  const token = localStorage.getItem('fake_token') || sessionStorage.getItem('fake_token')
  const user = localStorage.getItem('fake_user') || sessionStorage.getItem('fake_user') || ''

  useEffect(() => {
    if (!token) {
      navigate('/')
    }
  }, [navigate, token])

  const handleLogout = () => {
    localStorage.removeItem('fake_token')
    localStorage.removeItem('fake_user')
    localStorage.removeItem('fake_email')
    sessionStorage.removeItem('fake_token')
    sessionStorage.removeItem('fake_user')
    sessionStorage.removeItem('fake_email')
    navigate('/') 
  }

  return (
<div className="flex flex-col min-h-screen bg-slate-950">
  {token && <Nav />}
  
  <div className="flex flex-col items-center justify-center flex-grow px-6 py-12">
    <header className="text-center">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl">
        Bienvenido{user ? `, ${user}` : ''}
      </h1>
      <p className="mt-4 text-base text-slate-400 max-w-md mx-auto">
        Explora las funcionalidades y disfruta de la experiencia.
      </p>
    </header>

    <main className="mt-8">
      <button 
        onClick={handleLogout} 
        className="px-6 py-3 text-sm font-semibold text-white bg-emerald-600 rounded-md shadow-xs hover:bg-emerald-500 transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        Cerrar Sesión
      </button>
    </main>
  </div>
</div>
  )
}

export default Home
