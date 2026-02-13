import { useState } from 'react'

// nav links - si hay que agregar más, solo meter acá
const NAV_LINKS = [
  { label: 'Inicio', to: 'inicio' },
  { label: 'Tratamientos', to: 'tratamientos' },
  { label: 'Equipo', to: 'equipo' },
  { label: 'Testimonios', to: 'testimonios' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  // esto debería ser un hook pero para un proyecto chico va bien así
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('inicio')}>
            <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-serif text-xl">A</span>
            </div>
            <span className="font-serif text-xl md:text-2xl text-gray-800">Aura</span>
          </div>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <button 
                key={link.to}
                onClick={() => scrollTo(link.to)} 
                className="text-gray-600 hover:text-rose-500 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('reservar')}
              className="bg-gradient-to-r from-rose-400 to-pink-500 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-rose-200 transition-all"
            >
              Reservar Cita
            </button>
          </div>

          {/* Hamburger */}
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gray-600"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {NAV_LINKS.map(link => (
              <button 
                key={link.to}
                onClick={() => scrollTo(link.to)} 
                className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-rose-50 rounded-lg"
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('reservar')}
              className="w-full bg-gradient-to-r from-rose-400 to-pink-500 text-white px-6 py-2.5 rounded-full mt-2"
            >
              Reservar Cita
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
