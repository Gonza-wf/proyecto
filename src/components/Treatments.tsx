// tratamientos - datos del cliente, verificar si cambian precios
const treatments = [
  {
    icon: "✨",
    title: "Skinbooster & Bioestimulación",
    desc: "Hidratación profunda con ácido hialurónico no reticulado. Piel luminosa desde la primera sesión.",
    price: "Consultar",
    tags: ["Sin tiempo de recuperación", "Resultados progresivos", "2-3 sesiones"]
  },
  {
    icon: "💉",
    title: "Toxina Botulínica",
    desc: "Suaviza líneas de expresión manteniendo naturalidad. Aplicación precisa por médicos especialistas.",
    price: "Consultar",
    tags: ["Efecto en 5-7 días", "Duración 4-6 meses", "Sin aspecto congelado"]
  },
  {
    icon: "💎",
    title: "Rellenos con Ácido Hialurónico",
    desc: "Recupera volumen y define contornos faciales. Productos premium certificados.",
    price: "Consultar",
    tags: ["Resultados inmediatos", "Reversible", "Marcas certificadas"]
  },
  {
    icon: "🎯",
    title: "Radiofrecuencia Facial",
    desc: "Estimula colágeno y mejora la firmeza. Tecnología no invasiva de última generación.",
    price: "Consultar", 
    tags: ["Indoloro", "Sin agujas", "Pack 4-6 sesiones"]
  },
  {
    icon: "⚡",
    title: "Peeling Químico",
    desc: "Renueva la textura y unifica el tono. Protocolos personalizados según tu tipo de piel.",
    price: "Consultar",
    tags: ["Manchas y acné", "Poros dilatados", "Luminosidad"]
  },
  {
    icon: "🌟",
    title: "Mesoterapia Facial",
    desc: "Cóctel de vitaminas y antioxidantes aplicados directamente. Revitalización intensiva.",
    price: "Consultar",
    tags: ["Hidratación profunda", "Efecto glow", "Piel desvitalizada"]
  }
]

export function Treatments() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="tratamientos" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-rose-500 font-medium tracking-wide uppercase text-sm">Tratamientos</span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-3 mb-4">
            Protocolos personalizados para cada paciente
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Cada tratamiento comienza con una valoración completa. 
            No aplicamos protocolos genéricos — diseñamos un plan específico para tus objetivos.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((t, i) => (
            <article 
              key={i}
              className="group bg-white border border-gray-100 rounded-3xl p-8 hover:shadow-2xl hover:shadow-rose-100 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                {t.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{t.title}</h3>
              <p className="text-gray-600 mb-4">{t.desc}</p>
              
              <ul className="space-y-2 mb-6">
                {t.tags.map((tag, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-500">
                    <svg className="w-4 h-4 text-rose-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {tag}
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between">
                <span className="text-rose-500 font-semibold">{t.price}</span>
                <button 
                  onClick={() => scrollTo('reservar')}
                  className="text-rose-500 font-medium hover:text-rose-600 flex items-center gap-1"
                >
                  Reservar
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
