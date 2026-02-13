import { useState, useMemo } from 'react'

// servicios - el orden importa, los más pedidos van primero
const SERVICES = [
  "Consulta de valoración (gratuita)",
  "Toxina Botulínica",
  "Rellenos con Ácido Hialurónico",
  "Skinbooster & Bioestimulación",
  "Radiofrecuencia Facial",
  "Peeling Químico",
  "Otro / No estoy segura",
]

type FormErrors = {
  name?: string
  phone?: string
  service?: string
  date?: string
}

export function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  // min: hoy, max: 3 meses
  const minDate = useMemo(() => new Date().toISOString().split('T')[0], [])
  const maxDate = useMemo(() => {
    const d = new Date()
    d.setMonth(d.getMonth() + 3)
    return d.toISOString().split('T')[0]
  }, [])

  // validación de tel arg - no es perfecta pero cubre el 95% de casos
  const isValidPhone = (phone: string) => {
    const cleaned = phone.replace(/[\s\-\(\)]/g, '')
    return /^(\+?54)?[1-9]\d{9,10}$/.test(cleaned)
  }

  const validate = (): boolean => {
    const errs: FormErrors = {}

    if (!form.name.trim()) {
      errs.name = 'El nombre es requerido'
    } else if (form.name.trim().length < 3) {
      errs.name = 'Ingresá tu nombre completo'
    }

    if (!form.phone.trim()) {
      errs.phone = 'El teléfono es requerido'
    } else if (!isValidPhone(form.phone)) {
      errs.phone = 'Formato inválido. Ej: 11 1234-5678'
    }

    if (!form.service) errs.service = 'Seleccioná un servicio'

    if (!form.date) {
      errs.date = 'Seleccioná una fecha'
    } else {
      // chequear q no sea domingo
      const day = new Date(form.date + 'T00:00:00').getDay()
      if (day === 0) errs.date = 'No atendemos domingos'
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    
    // simulo el request - en prod esto sería fetch a /api/bookings o algo así
    await new Promise(r => setTimeout(r, 1500))
    
    // TODO: acá iría la integración con el backend
    // await fetch('/api/booking', { method: 'POST', body: JSON.stringify(form) })
    
    setLoading(false)
    setSent(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    
    // limpio el error cuando escribe
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const reset = () => {
    setForm({ name: '', phone: '', service: '', date: '' })
    setErrors({})
    setSent(false)
  }

  // Estado de éxito
  if (sent) {
    return (
      <section id="reservar" className="py-20 md:py-32 bg-gradient-to-b from-white to-rose-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-serif text-gray-800 mb-4">¡Solicitud Enviada!</h3>
            <p className="text-gray-600 mb-2">
              Gracias <span className="font-medium text-gray-800">{form.name.split(' ')[0]}</span>, recibimos tu solicitud.
            </p>
            <p className="text-gray-500 text-sm mb-8">
              Te contactaremos por WhatsApp al <span className="font-medium">{form.phone}</span> para confirmar.
            </p>
            
            {/* Resumen */}
            <div className="bg-rose-50 rounded-2xl p-6 mb-8 text-left">
              <h4 className="font-medium text-gray-800 mb-3">Resumen:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><span className="text-gray-400">Servicio:</span> {form.service}</li>
                <li>
                  <span className="text-gray-400">Fecha preferida:</span>{' '}
                  {new Date(form.date + 'T00:00:00').toLocaleDateString('es-AR', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long' 
                  })}
                </li>
              </ul>
            </div>

            <button onClick={reset} className="text-rose-500 hover:text-rose-600 font-medium transition-colors">
              ← Hacer otra consulta
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="reservar" className="py-20 md:py-32 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Info izquierda */}
          <div>
            <span className="text-rose-500 font-medium tracking-wide uppercase text-sm">Primer paso</span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-3 mb-6">
              Consulta de valoración gratuita
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Antes de cualquier tratamiento, evaluamos tu caso sin compromiso. 
              Te explicamos opciones, tiempos y costos reales. Sin presión.
            </p>

            <div className="space-y-6">
              {/* Ubicación */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Ubicación</h4>
                  <p className="text-gray-600">Av. Libertador 5280, Belgrano, CABA</p>
                </div>
              </div>

              {/* Horarios */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Horarios</h4>
                  <p className="text-gray-600">Lun a Vie: 9:00 - 19:00</p>
                  <p className="text-gray-600">Sáb: 9:00 - 14:00</p>
                </div>
              </div>

              {/* Tel */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Teléfono</h4>
                  <p className="text-gray-600">+54 11 5555-0123</p>
                </div>
              </div>
            </div>

            {/* Badge confianza */}
            <div className="mt-10 p-4 bg-white rounded-2xl border border-rose-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Clínica habilitada ANMAT</p>
                <p className="text-xs text-gray-500">Todos los tratamientos cumplen protocolos sanitarios</p>
              </div>
            </div>
          </div>

          {/* Form derecha */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
            <div className="mb-8">
              <h3 className="text-xl font-serif text-gray-900 mb-2">Reservá tu consulta</h3>
              <p className="text-gray-500 text-sm">Te confirmamos por WhatsApp en menos de 2hs.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              
              {/* Nombre */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Tu nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={loading}
                  className={`w-full px-4 py-3.5 border rounded-xl outline-none transition-all disabled:bg-gray-50 disabled:cursor-not-allowed ${
                    errors.name 
                      ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-400' 
                      : 'border-gray-200 focus:ring-2 focus:ring-rose-100 focus:border-rose-400'
                  }`}
                  placeholder="Ej: María García"
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <ErrorIcon />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Teléfono */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  WhatsApp / Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  disabled={loading}
                  className={`w-full px-4 py-3.5 border rounded-xl outline-none transition-all disabled:bg-gray-50 disabled:cursor-not-allowed ${
                    errors.phone 
                      ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-400' 
                      : 'border-gray-200 focus:ring-2 focus:ring-rose-100 focus:border-rose-400'
                  }`}
                  placeholder="11 1234-5678"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <ErrorIcon />
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Servicio */}
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  ¿Qué te interesa?
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  disabled={loading}
                  className={`w-full px-4 py-3.5 border rounded-xl outline-none transition-all bg-white disabled:bg-gray-50 disabled:cursor-not-allowed ${
                    errors.service 
                      ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-400' 
                      : 'border-gray-200 focus:ring-2 focus:ring-rose-100 focus:border-rose-400'
                  }`}
                >
                  <option value="">Seleccioná una opción</option>
                  {SERVICES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <ErrorIcon />
                    {errors.service}
                  </p>
                )}
              </div>

              {/* Fecha */}
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha preferida
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={minDate}
                  max={maxDate}
                  disabled={loading}
                  className={`w-full px-4 py-3.5 border rounded-xl outline-none transition-all disabled:bg-gray-50 disabled:cursor-not-allowed ${
                    errors.date 
                      ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-400' 
                      : 'border-gray-200 focus:ring-2 focus:ring-rose-100 focus:border-rose-400'
                  }`}
                />
                {errors.date && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <ErrorIcon />
                    {errors.date}
                  </p>
                )}
                <p className="mt-1.5 text-xs text-gray-400">Lun a Vie: 9-19h · Sáb: 9-14h</p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-rose-400 to-pink-500 text-white py-4 rounded-xl font-medium transition-all transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-rose-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Spinner />
                    Enviando...
                  </>
                ) : (
                  'Solicitar Turno'
                )}
              </button>

              <p className="text-center text-xs text-gray-400 pt-2">
                Sin compromiso · Respondemos en menos de 2 horas
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

// Componentes auxiliares - los dejo acá porque son chicos y solo se usan en este form
function ErrorIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  )
}

function Spinner() {
  return (
    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  )
}
