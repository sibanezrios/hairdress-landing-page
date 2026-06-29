'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function HairdressServices() {
  return (
    <section id="services" style={{ background: '#FAFAF8', padding: '80px 28px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div style={{ marginBottom: '48px' }}
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1C0F08', lineHeight: 1, letterSpacing: '-0.025em', textTransform: 'uppercase' }}>
            ¿Qué necesitas?
          </h2>
        </motion.div>

        {/* 2×2 card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ marginBottom: '24px' }}>

          {/* Corrección de Color — dark */}
          <motion.a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '32px', background: '#1C0F08', borderRadius: '20px', textDecoration: 'none', minHeight: '180px', cursor: 'pointer' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0 }}
            whileHover={{ scale: 1.015 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', color: '#FAFAF8', letterSpacing: '-0.015em', lineHeight: 1.1, textTransform: 'uppercase', maxWidth: '200px' }}>
                Corrección<br />de Color
              </h3>
              <div style={{ width: '36px', height: '36px', borderRadius: '100px', background: 'rgba(250,248,244,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ArrowRight size={14} color="#C9A87C" />
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1.1rem', color: '#C9A87C', letterSpacing: '-0.01em' }}>
              desde $120.000
            </p>
          </motion.a>

          {/* Cambio de Color — warm light */}
          <motion.a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '32px', background: '#EDE5D8', borderRadius: '20px', textDecoration: 'none', minHeight: '180px', cursor: 'pointer' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.07 }}
            whileHover={{ scale: 1.015 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', color: '#1C0F08', letterSpacing: '-0.015em', lineHeight: 1.1, textTransform: 'uppercase', maxWidth: '200px' }}>
                Cambio<br />de Color
              </h3>
              <div style={{ width: '36px', height: '36px', borderRadius: '100px', background: 'rgba(28,15,8,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ArrowRight size={14} color="#1C0F08" />
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1.1rem', color: '#1C0F08', letterSpacing: '-0.01em' }}>
              desde $90.000
            </p>
          </motion.a>

          {/* Decoloración — caramel */}
          <motion.a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '32px', background: '#C9A87C', borderRadius: '20px', textDecoration: 'none', minHeight: '180px', cursor: 'pointer' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.14 }}
            whileHover={{ scale: 1.015 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.6rem', letterSpacing: '0.16em', color: 'rgba(28,15,8,0.55)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                  popular
                </span>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', color: '#1C0F08', letterSpacing: '-0.015em', lineHeight: 1.1, textTransform: 'uppercase' }}>
                  Decoloración
                </h3>
              </div>
              <div style={{ width: '36px', height: '36px', borderRadius: '100px', background: 'rgba(28,15,8,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ArrowRight size={14} color="#1C0F08" />
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1.1rem', color: '#1C0F08', letterSpacing: '-0.01em' }}>
              desde $180.000
            </p>
          </motion.a>

          {/* Corte de Pelo */}
          <motion.div
            style={{ display: 'flex', flexDirection: 'column', padding: '32px', background: '#F0E8DC', borderRadius: '20px', minHeight: '180px' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.21 }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', color: '#1C0F08', letterSpacing: '-0.015em', lineHeight: 1.1, textTransform: 'uppercase', marginBottom: '20px' }}>
              Corte de Pelo
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, justifyContent: 'center' }}>
              {[
                ['Corto', 'hasta hombros', '$40.000'],
                ['Medio', 'hasta el busto', '$55.000'],
                ['Largo', 'más del busto', '$70.000'],
              ].map(([label, sub, price]) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.85rem', color: '#1C0F08' }}>
                      {label}
                    </span>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.82rem', color: 'rgba(28,15,8,0.58)', marginLeft: '6px' }}>
                      {sub}
                    </span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.9rem', color: '#1C0F08' }}>
                    {price}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer CTA */}
        <motion.div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '8px' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', background: '#1C0F08', color: '#FAFAF8', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', borderRadius: '100px', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#3A2010')}
            onMouseLeave={e => (e.currentTarget.style.background = '#1C0F08')}>
            Consultar precio <ArrowRight size={11} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
