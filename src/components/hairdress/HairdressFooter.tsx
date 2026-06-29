'use client'
const FOOTER_LINKS = {
  Servicios: ['Corrección de Color', 'Cambio de Color', 'Decoloración', 'Corte de Pelo'],
  Visítanos: ['Calle 86 #65-09', '2do piso, Villa Carolina', 'Lun–Sáb: 9h–19h', 'Dom: Cerrado'],
  Contacto: ['Reservar cita', '300 272 4118', 'Instagram'],
}

const linkHref: Record<string, string> = {
  'Reservar cita': '#booking',
  Instagram: 'https://instagram.com/siadstudios',
  '@siadstudios': 'https://instagram.com/siadstudios',
  '300 272 4118': 'https://wa.me/573002724118',
}

export default function HairdressFooter() {
  return (
    <footer style={{ background: '#1A1008', borderTop: '1px solid rgba(250,248,244,0.07)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '60px 28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '40px', borderBottom: '1px solid rgba(250,248,244,0.07)' }}>
        {Object.entries(FOOTER_LINKS).map(([section, items]) => (
          <div key={section}>
            <h3 style={{ marginBottom: '16px', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.62rem', letterSpacing: '0.22em', color: 'rgba(250,248,244,0.45)', textTransform: 'uppercase' }}>
              {section}
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {items.map(item => (
                <li key={item}>
                  {linkHref[item] ? (
                    <a href={linkHref[item]}
                      style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.88rem', color: 'rgba(250,248,244,0.65)', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#C9A87C')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,248,244,0.65)')}>
                      {item}
                    </a>
                  ) : (
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.88rem', color: 'rgba(250,248,244,0.65)' }}>
                      {item}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 4.5rem)', color: 'rgba(250,248,244,0.04)', letterSpacing: '-0.03em', lineHeight: 1, textTransform: 'uppercase', userSelect: 'none' }}>
          Siad Studios
        </span>
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.72rem', color: 'rgba(250,248,244,0.3)', letterSpacing: '0.06em' }}>
          © {new Date().getFullYear()} Siad Studios
        </span>
      </div>
    </footer>
  )
}
