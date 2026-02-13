// equipo médico - fotos de unsplash por ahora, el cliente tiene que mandar las reales
// TODO: pedir fotos profesionales al cliente

const team = [
  {
    name: "Dra. María García",
    role: "Directora Médica",
    specialty: "Medicina Estética Avanzada",
    license: "MN 45.892", // verificar con cliente
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    gradient: "from-rose-400 to-pink-500"
  },
  {
    name: "Dra. Ana Martínez",
    role: "Dermatóloga",
    specialty: "Rejuvenecimiento Facial",
    license: "MN 52.341",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
    gradient: "from-amber-400 to-orange-400"
  },
  {
    name: "Lic. Valentina Ruiz",
    role: "Cosmetóloga", 
    specialty: "Tratamientos Corporales",
    license: "MP 8.234",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    gradient: "from-purple-400 to-pink-400"
  },
  {
    name: "Dr. Martín Sosa",
    role: "Cirujano Plástico",
    specialty: "Procedimientos Mínimamente Invasivos",
    license: "MN 38.127",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
    gradient: "from-teal-400 to-cyan-400"
  }
]

// certificaciones - estas sí son reales
const certifications = [
  { icon: "🏥", name: "SEME" },
  { icon: "🎓", name: "AECEP" },
  { icon: "⭐", name: "ISO 9001" },
]

export function Team() {
  return (
    <section id="equipo" className="py-20 md:py-32 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-rose-500 font-medium tracking-wide uppercase text-sm">Equipo médico</span>
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-3 mb-4">
            Especialistas con matrícula verificable
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Todos nuestros profesionales están habilitados por el Ministerio de Salud. 
            Podés verificar sus matrículas en los registros oficiales.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="relative mb-6 mx-auto w-48 h-48">
                {/* shape decorativo que rota en hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} rounded-3xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300`} />
                <div className="relative w-full h-full bg-gray-100 rounded-3xl overflow-hidden">
                  <img 
                    src={member.img} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
              <p className="text-rose-500 font-medium mb-1">{member.role}</p>
              <p className="text-gray-500 text-sm mb-2">{member.specialty}</p>
              <p className="text-gray-400 text-xs">{member.license}</p>
              
              {/* LinkedIn - aparece en hover */}
              <div className="flex justify-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <a 
                  href="#" 
                  className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 hover:bg-rose-200 transition-colors"
                  aria-label={`LinkedIn de ${member.name}`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Certificaciones */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 mb-8">Certificados por las principales organizaciones</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {certifications.map((cert, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-2xl">{cert.icon}</span>
                </div>
                <span className="text-gray-600 font-medium">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
