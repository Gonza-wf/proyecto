// Hero principal - versión final después de varias iteraciones lol
// la imagen es de unsplash, después hay que cambiarla por fotos reales de la clínica

const stats = [
  { value: '+1,200', label: 'Tratamientos en 2024' },
  { value: '12', label: 'Años de experiencia' },
  { value: '4.8', label: 'Google Reviews' },
]

export function Hero() {
  
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden">
      {/* bg con gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-rose-50/30 to-white" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-rose-100/40 to-pink-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-gradient-to-br from-amber-50/50 to-rose-100/40 rounded-full blur-3xl" />
      
      {/* animaciones - las puse inline porque tailwind no tiene float */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .float-anim { animation: float 4s ease-in-out infinite; }
        .float-anim-delay { animation: float 4s ease-in-out infinite 1s; }
      `}</style>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Copy */}
          <div className="text-center md:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-50 border border-rose-100 text-rose-600 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-rose-400 rounded-full animate-pulse" />
              Consulta de valoración gratuita
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 leading-tight">
              Resultados visibles
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
                sin perder tu esencia.
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Medicina estética personalizada con tecnología de última generación. 
              Sin resultados artificiales, sin tiempo de recuperación.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
              <button 
                onClick={() => scrollTo('reservar')}
                className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:shadow-xl hover:shadow-rose-200/50 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Agendar Consulta Gratis
              </button>
              <button 
                onClick={() => scrollTo('tratamientos')}
                className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-50 hover:border-gray-400 transition-all"
              >
                Ver Tratamientos
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-gray-100 mt-8">
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl md:text-3xl font-semibold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Imagen */}
          <div className="relative">
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
              {/* shapes decorativos */}
              <div className="absolute -inset-4 bg-gradient-to-br from-rose-200/60 to-pink-300/40 rounded-[2rem] transform rotate-3 blur-sm" />
              <div className="absolute -inset-4 bg-gradient-to-tr from-amber-100/50 to-rose-200/30 rounded-[2rem] transform -rotate-2" />
              
              <div className="relative bg-white rounded-[1.5rem] overflow-hidden shadow-2xl h-full">
                <img 
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=750&fit=crop&crop=face"
                  alt="Tratamiento facial profesional"
                  className="w-full h-full object-cover"
                />
                {/* overlay sutil */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 via-transparent to-transparent" />
              </div>
            </div>
            
            {/* Card flotante 1 */}
            <div className="absolute -left-4 lg:-left-8 top-1/4 bg-white rounded-2xl shadow-lg p-4 hidden md:block float-anim">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">Resultados naturales</div>
                  <div className="text-xs text-gray-500">Sin aspecto artificial</div>
                </div>
              </div>
            </div>
            
            {/* Card flotante 2 */}
            <div className="absolute -right-4 lg:-right-8 bottom-1/3 bg-white rounded-2xl shadow-lg p-4 hidden md:block float-anim-delay">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">4.8 de 5 estrellas</div>
                  <div className="text-xs text-gray-500">+180 reseñas verificadas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
