import { Check, ArrowRight } from 'lucide-react'

const features = [
  'Calculator op maat',
  'Vragenflow afgestemd op jouw offerteproces',
  'Richtprijs voor de klant via mail',
  'Nieuwe aanvragen rechtstreeks in jouw mailbox',
  'Integratie op je bestaande website',
  'Branding in jouw huisstijl',
]

export default function Pricing() {
  return (
    <section id="pakketten" className="py-16 lg:py-24 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-accent uppercase mb-4">
            Pakketten
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight max-w-xl mx-auto text-balance">
            Eenvoudig. Snel gestart.
          </h2>
          <p className="mt-5 text-[16px] text-text-muted leading-relaxed max-w-lg mx-auto">
            Één aanbod. Geen keuze-stress.<br />
            Jij focust op je bedrijf, wij regelen de rest.
          </p>
        </div>

        {/* ── Prijskaart ──────────────────────────────── */}
        <div className="max-w-2xl mx-auto">
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #1E1612 0%, #141414 100%)',
              border:     '1px solid rgba(255,71,0,0.3)',
              boxShadow:  '0 0 0 1px rgba(255,90,31,0.08) inset, 0 8px 60px rgba(255,90,31,0.1), 0 2px 8px rgba(0,0,0,0.5)',
            }}
          >
            {/* Oranje toprand */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

            <div className="p-8 lg:p-10">

              {/* Prijs */}
              <div className="mb-8 pb-8" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <p
                  className="font-bold text-white"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', lineHeight: '1.1' }}
                >
                  €1.000 implementatie
                </p>
                <p className="text-[18px] font-semibold mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  + €300 per kwartaal
                </p>
                <p className="text-[12px] mt-3" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  12 maanden contract · Geen automatische verlenging
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3.5 mb-8">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(255,71,0,0.18)' }}
                    >
                      <Check className="w-2.5 h-2.5" style={{ color: '#FF4700' }} />
                    </div>
                    <span className="text-[14px] leading-snug" style={{ color: 'rgba(255,255,255,0.72)' }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Infobox */}
              <div
                className="rounded-xl px-4 py-3 mb-8"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border:     '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <p className="text-[12px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  Inbegrepen in de kwartaalvergoeding: hosting, updates, ondersteuning en toekomstige verbeteringen.
                </p>
              </div>

              {/* CTA */}
              <a
                href="/contact"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl text-[15px] font-semibold text-white transition-all duration-200"
                style={{
                  background: 'linear-gradient(135deg, #FF4700 0%, #e03e00 100%)',
                  boxShadow:  '0 4px 18px rgba(255,71,0,0.3)',
                }}
              >
                Start met de calculator
                <ArrowRight className="w-4 h-4" />
              </a>

            </div>
          </div>

        </div>

        {/* Risk reversal */}
        <div className="mt-12 text-center max-w-xl mx-auto">
          <p className="text-[13px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.38)' }}>
            Niet zeker of dit past bij jouw bedrijf? Plan een gesprek.<br />
            We kijken samen of het systeem voor jouw sector en werkwijze werkt.
          </p>
        </div>

      </div>
    </section>
  )
}
