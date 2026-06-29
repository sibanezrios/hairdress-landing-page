'use client'
import { useState } from 'react'
import { Check, ArrowRight, Zap, Globe, MessageCircle } from 'lucide-react'

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tag: 'Lanzamiento',
    price: '550.000',
    recurrent: null,
    description: 'Todo lo que necesitas para tener presencia digital profesional desde el primer día.',
    icon: Globe,
    highlight: false,
    features: [
      'Landing page a medida',
      'Diseño mobile-first',
      'Formulario de reserva por WhatsApp',
      'Galería de fotos y videos',
      'Sección de servicios y precios',
      'Mapa y datos de contacto',
      'Entrega en 7 días',
    ],
    note: '* Dominio y hosting no incluidos',
    cta: 'Quiero este plan',
  },
  {
    id: 'growth',
    name: 'Growth',
    tag: 'Más popular',
    price: '1.200.000',
    recurrent: '180.000',
    description: 'Tu negocio responde solo. Un asistente AI atiende tus clientes por WhatsApp las 24 horas.',
    icon: MessageCircle,
    highlight: true,
    features: [
      'Todo lo del plan Starter',
      'WhatsApp Business configurado',
      'Chatbot AI que responde preguntas',
      'Agenda citas automáticamente',
      'Respuestas personalizadas a tu negocio',
      'Soporte técnico mensual',
      'Reportes de conversaciones',
    ],
    note: '* Dominio y hosting no incluidos',
    cta: 'Quiero este plan',
  },
  {
    id: 'pro',
    name: 'Pro',
    tag: 'Visibilidad total',
    price: '2.200.000',
    recurrent: '350.000',
    description: 'Aparece primero cuando alguien busca tu servicio en Google. Clientes nuevos todos los meses.',
    icon: Zap,
    highlight: false,
    features: [
      'Todo lo del plan Growth',
      'Google My Business optimizado',
      'SEO local (aparecer en Maps)',
      'Palabras clave de tu ciudad',
      'Reseñas y fotos optimizadas',
      'Reporte mensual de posicionamiento',
      'Estrategia de contenido',
    ],
    note: '* Dominio y hosting no incluidos',
    cta: 'Quiero este plan',
  },
]

const FAQS = [
  {
    q: '¿Qué es Google My Business?',
    a: 'Es el perfil que aparece en Google Maps cuando alguien busca "peluquería cerca de mí". Con él optimizado, tu negocio aparece antes que la competencia y los clientes pueden llamarte, ver tus fotos y dejar reseñas directamente desde Google.',
  },
  {
    q: '¿Qué hace el chatbot de WhatsApp?',
    a: 'Responde automáticamente preguntas frecuentes (precios, horarios, ubicación), agenda citas y le confirma al cliente su reserva — todo sin que tengas que estar al teléfono. Funciona 24/7.',
  },
  {
    q: '¿El dominio está incluido?',
    a: 'No. El dominio (.com, .co, etc.) se paga aparte, generalmente entre $50.000 y $80.000 al año según el proveedor. Te recomendamos y acompañamos en la compra.',
  },
  {
    q: '¿Cuánto demora la entrega?',
    a: 'La landing page está lista en 7 días hábiles desde que nos das los materiales (fotos, colores, información). El chatbot y el SEO se activan en la segunda semana.',
  },
]

const WA = 'https://wa.me/573002724118'

export default function ServiciosPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <main style={{ background: '#FAFAF8', minHeight: '100svh', fontFamily: 'var(--font-heading)' }}>

      {/* Nav */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(250,250,248,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(26,16,8,0.07)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 28px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="/" style={{ fontWeight: 700, color: '#1A1008', fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none' }}>
            Siad Studios
          </a>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 22px', background: '#1A1008', color: '#FAFAF8', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', borderRadius: '100px', textDecoration: 'none', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#3A2010')}
            onMouseLeave={e => (e.currentTarget.style.background = '#1A1008')}>
            Hablar por WhatsApp <ArrowRight size={12} />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ paddingTop: '120px', paddingBottom: '80px', textAlign: 'center', padding: '120px 28px 80px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <span style={{ display: 'inline-block', marginBottom: '20px', padding: '6px 16px', background: 'rgba(201,168,124,0.12)', border: '1px solid rgba(201,168,124,0.3)', borderRadius: '100px', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C9A87C' }}>
            Presencia digital para negocios locales
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 700, color: '#1A1008', lineHeight: 1, letterSpacing: '-0.03em', textTransform: 'uppercase', marginBottom: '20px' }}>
            Tu negocio,<br />siempre abierto
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'rgba(26,16,8,0.55)', lineHeight: 1.6, marginBottom: '36px' }}>
            Páginas web, chatbots de WhatsApp y posicionamiento en Google — todo diseñado para que consigas más clientes sin hacer nada extra.
          </p>
          <a href="#planes"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 32px', background: '#C9A87C', color: '#1A1008', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '100px', textDecoration: 'none', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#A8865A')}
            onMouseLeave={e => (e.currentTarget.style.background = '#C9A87C')}>
            Ver planes <ArrowRight size={13} />
          </a>
        </div>
      </section>

      {/* Plans */}
      <section id="planes" style={{ padding: '0 28px 100px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', alignItems: 'start' }}>
            {PLANS.map(plan => {
              const Icon = plan.icon
              return (
                <div key={plan.id}
                  style={{
                    background: plan.highlight ? '#1A1008' : '#fff',
                    border: plan.highlight ? 'none' : '1px solid rgba(26,16,8,0.1)',
                    borderRadius: '20px',
                    padding: '36px 32px',
                    position: 'relative',
                    boxShadow: plan.highlight ? '0 20px 60px rgba(26,16,8,0.18)' : '0 2px 12px rgba(26,16,8,0.04)',
                    transform: plan.highlight ? 'scale(1.03)' : 'scale(1)',
                  }}>

                  {/* Tag */}
                  <span style={{
                    display: 'inline-block', marginBottom: '24px',
                    padding: '4px 12px',
                    background: plan.highlight ? 'rgba(201,168,124,0.2)' : 'rgba(26,16,8,0.05)',
                    borderRadius: '100px',
                    fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: plan.highlight ? '#C9A87C' : 'rgba(26,16,8,0.5)',
                  }}>
                    {plan.tag}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Icon size={18} color={plan.highlight ? '#C9A87C' : '#1A1008'} />
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: plan.highlight ? '#FAFAF8' : '#1A1008', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      {plan.name}
                    </h2>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: plan.highlight ? 'rgba(250,248,244,0.55)' : 'rgba(26,16,8,0.5)', lineHeight: 1.5, marginBottom: '28px' }}>
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div style={{ marginBottom: '28px' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 500, color: plan.highlight ? 'rgba(250,248,244,0.4)' : 'rgba(26,16,8,0.35)' }}>$</span>
                      <span style={{ fontSize: '2rem', fontWeight: 700, color: plan.highlight ? '#FAFAF8' : '#1A1008', letterSpacing: '-0.03em' }}>{plan.price}</span>
                      <span style={{ fontSize: '0.75rem', color: plan.highlight ? 'rgba(250,248,244,0.4)' : 'rgba(26,16,8,0.4)' }}>COP único</span>
                    </div>
                    {plan.recurrent && (
                      <div style={{ marginTop: '4px', fontSize: '0.78rem', color: plan.highlight ? 'rgba(250,248,244,0.45)' : 'rgba(26,16,8,0.4)' }}>
                        + ${plan.recurrent} COP / mes
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
                    {plan.features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <Check size={14} color={plan.highlight ? '#C9A87C' : '#C9A87C'} style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.85rem', color: plan.highlight ? 'rgba(250,248,244,0.8)' : 'rgba(26,16,8,0.75)' }}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`${WA}?text=${encodeURIComponent(`Hola, me interesa el plan ${plan.name} de ${plan.price} COP. ¿Podemos hablar?`)}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      padding: '14px 24px',
                      background: plan.highlight ? '#C9A87C' : '#1A1008',
                      color: plan.highlight ? '#1A1008' : '#FAFAF8',
                      fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                      borderRadius: '100px', textDecoration: 'none', transition: 'opacity 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                    onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                    {plan.cta} <ArrowRight size={13} />
                  </a>

                  <p style={{ marginTop: '14px', fontSize: '0.7rem', color: plan.highlight ? 'rgba(250,248,244,0.3)' : 'rgba(26,16,8,0.3)', textAlign: 'center' }}>
                    {plan.note}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '0 28px 100px' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, color: '#1A1008', letterSpacing: '-0.02em', textTransform: 'uppercase', marginBottom: '48px', textAlign: 'center' }}>
            Preguntas frecuentes
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderTop: '1px solid rgba(26,16,8,0.08)', overflow: 'hidden' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '16px' }}>
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.95rem', color: '#1A1008' }}>{faq.q}</span>
                  <span style={{ fontSize: '1.2rem', color: 'rgba(26,16,8,0.35)', flexShrink: 0, transform: openFaq === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}>+</span>
                </button>
                {openFaq === i && (
                  <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.88rem', color: 'rgba(26,16,8,0.6)', lineHeight: 1.7, paddingBottom: '22px' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
            <div style={{ borderTop: '1px solid rgba(26,16,8,0.08)' }} />
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section style={{ padding: '80px 28px', background: '#1A1008', textAlign: 'center' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 700, color: '#FAFAF8', letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 1, marginBottom: '16px' }}>
            ¿Listo para empezar?
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'rgba(250,248,244,0.5)', marginBottom: '36px', lineHeight: 1.6 }}>
            Escríbenos y en menos de 24 horas te contamos cómo podemos hacer crecer tu negocio.
          </p>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 36px', background: '#C9A87C', color: '#1A1008', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '100px', textDecoration: 'none', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#A8865A')}
            onMouseLeave={e => (e.currentTarget.style.background = '#C9A87C')}>
            Hablar por WhatsApp <ArrowRight size={13} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '28px', textAlign: 'center', borderTop: '1px solid rgba(26,16,8,0.07)' }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', color: 'rgba(26,16,8,0.3)' }}>
          © {new Date().getFullYear()} Siad Studios
        </span>
      </footer>

    </main>
  )
}
