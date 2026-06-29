'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TESTIMONIALS = [
  {
    name: 'Sofía M.',
    text: 'Nunca había sentido mi cabello tan vivo. La corrección de color quedó impecable, exactamente lo que quería.',
    service: 'Corrección de color',
  },
  {
    name: 'Isabel R.',
    text: 'El cambio de color fue increíble. Se nota el amor y la técnica en cada detalle. Sin duda la mejor colorista.',
    service: 'Cambio de color',
  },
  {
    name: 'Laura V.',
    text: 'El ambiente es cálido y profesional. Me fui con el color que siempre soñé y un corte perfecto.',
    service: 'Color + Corte',
  },
]

export default function HairdressTestimonials() {
  const [active, setActive] = useState(0)
  const t = TESTIMONIALS[active]

  return (
    <section style={{ background: '#1C0F08', borderTop: '1px solid rgba(250,248,244,0.06)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 28px' }}>

        <div className="grid md:grid-cols-[1fr_80px] gap-10 items-start">
          <div>
            <div aria-hidden style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(5rem, 10vw, 9rem)', color: '#C9A87C', lineHeight: 0.7, marginBottom: '2rem', opacity: 0.3 }}>
              &ldquo;
            </div>
            <AnimatePresence mode="wait">
              <motion.blockquote key={`q-${active}`}
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.35 }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 'clamp(1.2rem, 2.5vw, 2rem)', color: '#FAFAF8', lineHeight: 1.4, letterSpacing: '-0.01em' }}>
                  {t.text}
                </p>
              </motion.blockquote>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div key={`m-${active}`} className="flex items-center gap-3 mt-7"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.1 }}>
                <div style={{ width: '28px', height: '1.5px', background: '#C9A87C' }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.82rem', color: '#FAFAF8' }}>{t.name}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.1em', color: '#C9A87C', marginTop: '1px' }}>{t.service}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-row md:flex-col gap-4 pt-1">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                className="flex items-center gap-2 transition-all duration-300"
                style={{ opacity: i === active ? 1 : 0.3 }}>
                <div style={{ height: '1.5px', background: i === active ? '#C9A87C' : '#FAFAF8', width: i === active ? '24px' : '12px', transition: 'width 0.3s, background 0.3s' }} />
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.55rem', letterSpacing: '0.15em', color: i === active ? '#C9A87C' : '#FAFAF8', textTransform: 'uppercase' }}>
                  0{i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
