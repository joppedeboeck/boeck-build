'use client'

import Nav from '@/components/nav'
import Footer from '@/components/footer'
import { useEffect } from 'react'

/* ─── Calendly inline widget ─────────────────────── */
function CalendlyLoader() {
  useEffect(() => {
    if (!document.querySelector('script[src*="calendly"]')) {
      const script = document.createElement('script')
      script.src = 'https://assets.calendly.com/assets/external/widget.js'
      script.async = true
      document.head.appendChild(script)
    }
  }, [])
  return null
}

/* ─── Pagina ─────────────────────────────────────── */
export default function Contact() {
  return (
    <main className="relative bg-[#0A0A0A] overflow-x-hidden">
      <CalendlyLoader />
      <Nav />

      <section className="relative min-h-screen flex items-start pt-36 pb-24 overflow-hidden">

        {/* Achtergrond glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 40% at 50% 0%, rgba(255,71,0,0.05) 0%, transparent 60%)',
          }}
        />

        {/* Dotpatroon */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:  'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize:   '44px 44px',
            maskImage:        'radial-gradient(ellipse 70% 60% at 50% 30%, black 0%, transparent 100%)',
            WebkitMaskImage:  'radial-gradient(ellipse 70% 60% at 50% 30%, black 0%, transparent 100%)',
          }}
        />

        <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8">

          {/* ── Twee kolommen ──────────────────────── */}
          <div className="grid lg:grid-cols-[1fr_1.25fr] gap-14 xl:gap-20 items-start">

            {/* ── Links: tekst + Joppe blok ─────────── */}
            <div className="flex flex-col gap-10">

              <div className="space-y-6">
                <h1
                  className="font-bold text-white tracking-tight"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', lineHeight: '1.12' }}
                >
                  <span className="block whitespace-nowrap">10 minuten aan de telefoon.</span>
                  <span className="block whitespace-nowrap">Dan weet je genoeg.</span>
                </h1>

                <div className="space-y-5 pt-2" style={{ fontSize: 'clamp(0.97rem, 1.3vw, 1.08rem)' }}>
                  <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: '1.7' }}>
                    Geen vergadering. Geen scherm delen.<br />
                    Gewoon een kort gesprek terwijl jij onderweg bent.
                  </p>

                  <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: '1.7' }}>
                    Voor je naar de werf vertrekt.<br />
                    Op de terugweg.<br />
                    &apos;s Avonds na het werk.
                  </p>

                  <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: '1.7' }}>
                    Jij kiest het moment. Ik pas mij aan.
                  </p>

                  <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: '1.7' }}>
                    Jij vertelt kort over jouw bedrijf en hoe jij vandaag offertes maakt.<br />
                    Ik luister en stel een paar vragen.
                  </p>

                  <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: '1.7' }}>
                    Is er interesse?<br />
                    Dan spreken we af om eens kort samen te zitten.
                  </p>
                </div>
              </div>

              {/* Joppe foto + naam */}
              <div className="flex items-center gap-12 mt-6">
                <img
                  src="/foto-joppe.jpeg"
                  alt="Joppe De Boeck"
                  style={{
                    width:          '160px',
                    height:         '160px',
                    borderRadius:   '50%',
                    objectFit:      'cover',
                    objectPosition: 'center top',
                    border:         '2px solid rgba(255,71,0,0.25)',
                    boxShadow:      '0 0 0 6px rgba(255,71,0,0.05), 0 8px 32px rgba(0,0,0,0.5)',
                    flexShrink:     0,
                  }}
                />
                <div>
                  <p className="font-bold text-white text-[24px] leading-snug">Joppe De Boeck</p>
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase" style={{ color: 'rgba(255,71,0,0.55)', marginTop: '16px' }}>
                    Liever een mail?
                  </p>
                  <a
                    href="mailto:info@boeckbuild.be"
                    className="block text-[14px] transition-colors"
                    style={{ color: 'rgba(255,255,255,0.75)' }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#fff')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.75)')}
                  >
                    info@boeckbuild.be
                  </a>
                </div>
              </div>

            </div>

            {/* ── Rechts: Calendly ──────────────────── */}
            <div className="h-full">
              <div
                className="w-full h-full rounded-2xl overflow-hidden relative"
                style={{
                  background:  'rgba(255,255,255,0.02)',
                  border:      '1px solid rgba(255,255,255,0.07)',
                  boxShadow:   '0 8px 40px rgba(0,0,0,0.45)',
                  maxHeight:   '1000px',
                }}
              >
                <div
                  className="calendly-inline-widget"
                  data-url="https://calendly.com/joppe-boeckbuild/30min?background_color=0f0f0f&text_color=ffffff&primary_color=ff4700&hide_gdpr_banner=1"
                  style={{ minWidth: '320px', height: '1000px', overflow: 'hidden' }}
                />
                {/* Overlay — dekt tijdzonebalk en lege ruimte onderaan weg */}
                <div
                  className="absolute bottom-0 left-0 right-0"
                  style={{ height: '80px', background: '#0f0f0f', zIndex: 10 }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
