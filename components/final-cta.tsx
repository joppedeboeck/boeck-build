'use client'

export default function FinalCTA() {
  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-0 via-surface-1/40 to-surface-0 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className="rounded-3xl overflow-hidden border border-accent/15 relative"
          style={{
            background: 'linear-gradient(160deg, #1A1412 0%, #131313 60%, #0F0F0F 100%)',
            boxShadow: '0 0 0 1px rgba(255,90,31,0.08) inset, 0 40px 80px rgba(0,0,0,0.6)',
          }}
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

          <div className="relative px-10 py-16 lg:px-16 lg:py-20">
            <div className="grid lg:grid-cols-[1fr,auto] gap-12 items-center">

              {/* Links — tekst */}
              <div className="max-w-2xl">
                <div className="space-y-5">
                  <h2
                    className="font-bold tracking-tight leading-tight whitespace-nowrap"
                    style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2.2rem)' }}
                  >
                    <span style={{ color: 'rgba(255,255,255,0.95)' }}>Eerst het lek dichten. </span>
                    <span style={{ color: 'rgba(255,255,255,0.28)' }}>Dan pas water bijpompen.</span>
                  </h2>

                  <div className="pt-2 space-y-4">
                    <p className="text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.58)' }}>
                      Je hebt geen extra leads nodig.
                    </p>
                    <p className="text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                      Je hebt een systeem nodig dat de koopintentie van klanten duidelijk maakt voor je een offerte maakt.
                    </p>
                    <p className="text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                      Zo verspil je geen uren meer aan plaatsbezoeken, opvolging en offertes voor mensen die toch nooit gaan kopen.
                    </p>
                    <p className="text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                      Zolang dat probleem niet opgelost is, wordt het tijdverlies alleen maar groter.
                    </p>
                    <p className="text-[15px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                      Stuur je extra verkeer naar je website? Dan maak je het voor jezelf alleen maar lastiger.
                    </p>
                    <p className="text-[15px] font-semibold leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                      Los het eerst op. Dan pas groeien.
                    </p>
                  </div>
                </div>
              </div>

              {/* Rechts — knop */}
              <div className="flex items-center justify-center">
                <a
                  href="mailto:hallo@boeck-build.be"
                  className="inline-flex items-center justify-center px-8 py-5 text-white font-bold text-[16px] rounded-2xl whitespace-nowrap"
                  style={{
                    background: 'linear-gradient(135deg, #FF4700 0%, #e03e00 100%)',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                    boxShadow:  '0 2px 8px rgba(0,0,0,0.3)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(-2px)'
                    el.style.boxShadow = '0 6px 20px rgba(0,0,0,0.35)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(0)'
                    el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)'
                  }}
                >
                  Plan een gesprek
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
