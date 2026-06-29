'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, MapPin } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Servicios', href: '#services' },
  { label: 'Galería', href: '#gallery' },
  { label: 'Reservar', href: '#booking' },
]

const MAPS_URL = 'https://maps.google.com/?q=Calle+86+%2365-09+Villa+Carolina+Barranquilla+Colombia'

export default function HairdressNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: '#FAFAF8', borderBottom: '1px solid rgba(28,15,8,0.07)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 28px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: '#1C0F08', fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Siad Studios
        </span>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href}
              style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.85rem', letterSpacing: '0.05em', color: 'rgba(28,15,8,0.45)', textTransform: 'uppercase', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C9A87C')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(28,15,8,0.45)')}>
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {/* Map button */}
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"
            title="Ver ubicación"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 18px', border: '1.5px solid rgba(28,15,8,0.14)', borderRadius: '100px', fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.75rem', letterSpacing: '0.05em', color: 'rgba(28,15,8,0.55)', textTransform: 'uppercase', transition: 'border-color 0.2s, color 0.2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#C9A87C'; (e.currentTarget as HTMLElement).style.color = '#C9A87C'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(28,15,8,0.14)'; (e.currentTarget as HTMLElement).style.color = 'rgba(28,15,8,0.55)'; }}>
            <MapPin size={13} />
            Ubicación
          </a>
          {/* WhatsApp button */}
          <a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', padding: '10px 24px', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.06em', color: '#FAFAF8', background: '#C9A87C', borderRadius: '100px', textTransform: 'uppercase', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#A8865A')}
            onMouseLeave={e => (e.currentTarget.style.background = '#C9A87C')}>
            WhatsApp
          </a>
        </div>

        <button onClick={() => setMenuOpen(v => !v)} className="md:hidden" style={{ color: '#1C0F08' }}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div className="md:hidden flex flex-col" style={{ background: '#FAFAF8', borderTop: '1px solid rgba(28,15,8,0.06)' }}
          initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
              style={{ padding: '14px 28px', fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.8rem', letterSpacing: '0.06em', color: 'rgba(28,15,8,0.55)', textTransform: 'uppercase', borderBottom: '1px solid rgba(28,15,8,0.05)' }}>
              {l.label}
            </a>
          ))}
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}
            style={{ padding: '14px 28px', fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.8rem', letterSpacing: '0.06em', color: 'rgba(28,15,8,0.55)', textTransform: 'uppercase', borderBottom: '1px solid rgba(28,15,8,0.05)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={13} /> Ubicación
          </a>
          <a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}
            style={{ padding: '14px 28px', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.06em', color: '#C9A87C', textTransform: 'uppercase' }}>
            WhatsApp
          </a>
        </motion.div>
      )}
    </nav>
  )
}
