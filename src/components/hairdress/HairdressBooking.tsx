'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const SERVICES = ['Corrección de Color', 'Cambio de Color', 'Decoloración', 'Corte Corto', 'Corte Medio', 'Corte Largo']

export default function HairdressBooking() {
  const [service, setService] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [date, setDate] = useState('')
  const [focused, setFocused] = useState<string | null>(null)

  const formatDate = (d: string) => {
    if (!d) return ''
    const dt = new Date(d + 'T12:00:00')
    return dt.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  }

  const inp = (f: string): React.CSSProperties => ({
    fontFamily: 'var(--font-heading)',
    fontWeight: 400,
    color: '#1A1008',
    fontSize: '0.95rem',
    background: 'transparent',
    width: '100%',
    padding: '14px 0',
    outline: 'none',
    borderBottom: `1.5px solid ${focused === f ? '#C9A87C' : 'rgba(26,16,8,0.2)'}`,
    transition: 'border-color 0.2s',
  })

  return (
    <section id="booking" style={{ background: '#F8F5F1', borderTop: '1px solid rgba(26,16,8,0.09)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '64px 28px 40px', borderBottom: '1px solid rgba(26,16,8,0.09)' }}>
        <motion.h2
          style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#1A1008', lineHeight: 1, letterSpacing: '-0.02em', textTransform: 'uppercase' }}
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          Reservar
        </motion.h2>
      </div>

      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '56px 28px' }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}>

          {/* Service selector */}
          <div style={{ marginBottom: '40px' }}>
            <label style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.14em', color: 'rgba(26,16,8,0.65)', textTransform: 'uppercase', display: 'block', marginBottom: '14px' }}>
              Servicio
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {SERVICES.map(s => (
                <button key={s} onClick={() => setService(s)}
                  style={{
                    fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.8rem', letterSpacing: '0.02em',
                    padding: '9px 18px',
                    border: `1.5px solid ${service === s ? '#C9A87C' : 'rgba(26,16,8,0.22)'}`,
                    color: service === s ? '#1A1008' : 'rgba(26,16,8,0.65)',
                    background: service === s ? 'rgba(201,168,124,0.12)' : 'transparent',
                    borderRadius: '100px',
                    transition: 'all 0.2s',
                  }}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Fields */}
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-8" style={{ marginBottom: '40px' }}>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre completo" type="text"
              style={inp('name')} onFocus={() => setFocused('name')} onBlur={() => setFocused(null)} />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Correo electrónico" type="email"
              style={inp('email')} onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} />
            <input value={date} onChange={e => setDate(e.target.value)} type="date"
              style={{ ...inp('date'), color: date ? '#1A1008' : 'rgba(26,16,8,0.4)', colorScheme: 'light' }}
              onFocus={() => setFocused('date')} onBlur={() => setFocused(null)} />
          </div>

          <a
            href={`https://wa.me/573002724118?text=${encodeURIComponent(`Hola, soy ${name || '...'}${service ? `, quiero el servicio de ${service}` : ', quiero agendar una cita'}${date ? `, para el ${formatDate(date)}` : ''}.`)}`}
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '16px 32px', background: '#1C0F08', color: '#FAFAF8', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'background 0.2s', borderRadius: '100px' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#3A2010')}
            onMouseLeave={e => (e.currentTarget.style.background = '#1C0F08')}>
            Solicitar por WhatsApp <ArrowRight size={13} />
          </a>

        </motion.div>
      </div>
    </section>
  )
}
