'use client'

/* ─── Systeem preview sectie ─────────────────────── */

export default function SystemPreview() {
  return (
    <section className="py-14 lg:py-20 relative overflow-hidden">

      {/* Toprand */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-14 xl:gap-20 items-start">

          {/* ── LINKS — iframe + disclaimer ────────── */}
          <div className="w-full order-2 lg:order-1">
            <div
              className="w-full rounded-2xl overflow-hidden"
              style={{
                height: '620px',
                position: 'relative',
                boxShadow: '0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)',
              }}
            >
              <iframe
                src="https://v0-roof-quote-funnel.vercel.app/"
                title="Richtprijscalculator preview"
                loading="lazy"
                style={{
                  width:           '142.86%',
                  height:          '886px',
                  border:          'none',
                  display:         'block',
                  transformOrigin: 'top left',
                  transform:       'scale(0.7)',
                }}
              />
            </div>

            {/* Disclaimer — begrensd tot breedte iframe-kolom */}
            <p className="text-[12px] leading-relaxed mt-4 text-center" style={{ color: 'rgba(255,255,255,0.28)' }}>
              Dit is een voorbeeld voor een dakwerker. De calculator wordt volledig op maat gebouwd voor jouw vakgebied en werkproces.
            </p>
          </div>

          {/* ── RECHTS — tekst ─────────────────────── */}
          <div className="lg:pl-4 order-1 lg:order-2">

            {/* Label */}
            <p
              className="text-[10px] font-bold tracking-[0.22em] uppercase mb-5"
              style={{ color: 'rgba(255,71,0,0.55)' }}
            >
              De oplossing
            </p>

            {/* Kop */}
            <h2
              className="font-bold text-white tracking-tight mb-8 text-left"
              style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', lineHeight: '1.15' }}
            >
              <span className="block">Jij kiest wie je tijd waard is.</span>
              <span className="block">Voor je een offerte maakt.</span>
            </h2>

            {/* Alinea's */}
            <div>
              <p className="text-[14.5px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.68)', marginBottom: '1rem' }}>
                De bouwheer komt op je website, vult zijn project in en krijgt meteen een richtprijs.
              </p>
              <p className="text-[14.5px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.68)', marginBottom: '1rem' }}>
                Jij krijgt een melding met zijn gegevens, zijn budget en zijn timing.
              </p>
              <p className="text-[14.5px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)', marginBottom: '1rem' }}>
                Voor je belt weet je al wie het is en wat hij wil.
              </p>
              <p className="text-[14.5px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.68)', marginBottom: '1rem' }}>
                Twee minuten bellen.<br />
                Is het niks? Dan stopt het hier.<br />
                Geen rit. Geen uren offertewerk. Geen opvolging die nergens toe leidt.
              </p>
              <p className="text-[14.5px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)', marginBottom: '1rem' }}>
                Is het serieus?<br />
                Dan ga jij je tijd investeren, met alle info al in handen.
              </p>
              <p className="text-[15px] font-bold" style={{ color: 'rgba(255,255,255,0.9)', marginTop: '1.5rem' }}>
                Jij beslist wie je tijd waard is.
              </p>

              <a
                href="#hoe-het-werkt-detail"
                className="inline-flex items-center justify-center px-7 py-[14px] rounded-[14px] text-[14px] font-semibold"
                style={{
                  marginTop:  '2rem',
                  color:      '#fff',
                  background: 'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
                  border:     'none',
                  boxShadow:  '0 4px 22px rgba(255,71,0,0.35)',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(-2px)'
                  el.style.boxShadow = '0 8px 28px rgba(255,71,0,0.45)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = '0 4px 22px rgba(255,71,0,0.35)'
                }}
              >
                Bekijk hoe we starten
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
