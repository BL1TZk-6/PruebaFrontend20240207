import { Link } from 'react-router' 

const Nav = () => {
  return (
   <nav className="sticky top-0 z-50 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex h-16 items-center justify-between">
      <div className="text-base font-bold text-slate-100 tracking-tight">
        Publicaciones de la gente :O
      </div>
      <ul className="flex space-x-6 text-sm font-medium">
        <li>
          <Link 
            to="/home" 
            className="text-slate-300 hover:text-emerald-400 transition duration-150 ease-in-out"
          >
            Home
          </Link>
        </li>
        <li>
          <Link 
            to="/data" 
            className="text-slate-300 hover:text-emerald-400 transition duration-150 ease-in-out"
          >
            Publicaciones
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
  )
}

export default Nav
