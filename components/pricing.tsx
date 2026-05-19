import { Check, ArrowRight } from 'lucide-react'

/* ─── Pakketten ──────────────────────────────────── */
const mainPlans = [
  {
    name:     'Basis',
    tagline:  'Eenvoudig. Snel gestart.',
    price:    'vanaf €2.500',
    note:     'eenmalig',
    featured: false,
    badge:    null,
    features: [
      'Calculator op maat gebouwd',
      'Bouwheer ontvangt richtprijs automatisch via mail',
      'Nieuwe aanvragen komen rechtstreeks in jouw mailbox',
      'Integratie op je bestaande website',
      'Inclusief opvolgtemplate voor warme leads',
      '30 dagen support na livegang',
    ],
    cta: 'Ik wil de calculator',
  },
  {
    name:     'Structuur',
    tagline:  'Het volledige systeem.',
    price:    'vanaf €5.500',
    note:     'eenmalig',
    featured: true,
    badge:    'Meest gekozen',
    features: [
      'Alles uit Basis',
      'Aparte webpagina met calculator',
      'Automatische opvolging van warme leads',
      'Koppeling met opvolgsysteem of CRM',
      '60 dagen optimalisatie na livegang',
    ],
    cta: 'Ik wil het volledige systeem',
  },
]

const supportPlan = {
  name:     'Support & Optimalisatie',
  price:    'vanaf €300/maand',
  subnote:  'Maandelijks opzegbaar. Geen lock-in.',
  features: [
    'Ondersteuning en aanpassingen',
    'Doorlopende optimalisatie',
    'Nieuwe uitbreidingen mogelijk',
    'Strategisch meedenken',
  ],
  cta: 'Voeg support toe',
}

/* ─── Feature rij ────────────────────────────────── */
function FeatureItem({ label, featured }: { label: string; featured: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <div
        className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{
          background: featured ? 'rgba(255,71,0,0.18)' : 'rgba(255,255,255,0.07)',
        }}
      >
        <Check
          className="w-2.5 h-2.5"
          style={{ color: featured ? '#FF4700' : 'rgba(255,255,255,0.45)' }}
        />
      </div>
      <span className="text-[13px] leading-snug" style={{ color: 'rgba(255,255,255,0.65)' }}>
        {label}
      </span>
    </li>
  )
}

/* ─── Hoofdcomponent ─────────────────────────────── */
export default function Pricing() {
  return (
    <section id="pakketten" className="py-32 lg:py-40 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-accent uppercase mb-4">
            Pakketten
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight max-w-xl mx-auto text-balance">
            Kies het pakket dat bij jouw bedrijf past
          </h2>
          <p className="mt-5 text-[16px] text-text-muted max-w-lg mx-auto leading-relaxed">
            Geen software die je huurt. Een systeem dat we installeren.
          </p>
          <p className="mt-3 text-[13px] text-center" style={{ color: 'rgba(255,255,255,0.38)' }}>
            Na installatie ben je volledig eigenaar. Geen licentiekosten, geen afhankelijkheid.
          </p>
        </div>

        {/* ── Twee hoofdpakketten ──────────────────── */}
        <div className="grid sm:grid-cols-2 gap-5 mb-10 items-stretch">
          {mainPlans.map((plan) => (
            <div
              key={plan.name}
              className="relative rounded-2xl overflow-hidden"
              style={
                plan.featured
                  ? {
                      background: 'linear-gradient(160deg, #1E1612 0%, #141414 100%)',
                      border:     '1px solid rgba(255,71,0,0.3)',
                      boxShadow:  '0 0 0 1px rgba(255,90,31,0.08) inset, 0 8px 60px rgba(255,90,31,0.1), 0 2px 8px rgba(0,0,0,0.5)',
                    }
                  : {
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 60%), #111111',
                      border:     '1px solid rgba(255,255,255,0.08)',
                      boxShadow:  '0 2px 8px rgba(0,0,0,0.4)',
                    }
              }
            >
              {/* Oranje toprand bij featured */}
              {plan.featured && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
              )}

              {/* Badge */}
              {plan.badge && (
                <div className="absolute top-5 right-5">
                  <span className="px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-bold uppercase tracking-wider">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="p-7 lg:p-8 flex flex-col h-full">

                {/* Naam + ondertitel */}
                <div className="mb-5">
                  <h3
                    className="text-[18px] font-bold mb-1"
                    style={{ color: plan.featured ? '#FF5A1F' : 'rgba(255,255,255,0.92)' }}
                  >
                    {plan.name}
                  </h3>
                  <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.42)' }}>
                    {plan.tagline}
                  </p>
                </div>

                {/* Prijs */}
                <div className="mb-6 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  <p
                    className="text-[22px] font-bold"
                    style={{ color: plan.featured ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.82)' }}
                  >
                    {plan.price}
                  </p>
                  <p className="text-[12px] mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    {plan.note}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <FeatureItem key={f} label={f} featured={plan.featured} />
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-[14px] font-semibold transition-all duration-200 mt-auto"
                  style={
                    plan.featured
                      ? {
                          background: 'linear-gradient(135deg, #FF4700 0%, #e03e00 100%)',
                          color:      '#fff',
                          boxShadow:  '0 4px 18px rgba(255,71,0,0.3)',
                        }
                      : {
                          background: 'rgba(255,255,255,0.05)',
                          color:      'rgba(255,255,255,0.8)',
                          border:     '1px solid rgba(255,255,255,0.1)',
                        }
                  }
                >
                  {plan.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ── Support & Optimalisatie ──────────────── */}
        <div className="text-center mb-4">
          <span
            className="text-[10px] font-bold tracking-[0.18em] uppercase"
            style={{ color: 'rgba(255,255,255,0.28)' }}
          >
            Optioneel toe te voegen
          </span>
        </div>

        <div
          className="max-w-xl mx-auto rounded-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 60%), #111111',
            border:     '1px solid rgba(255,255,255,0.08)',
            boxShadow:  '0 2px 8px rgba(0,0,0,0.4)',
          }}
        >
          <div className="p-7 lg:p-8">

            {/* Naam */}
            <div className="mb-5">
              <h3 className="text-[18px] font-bold mb-1" style={{ color: 'rgba(255,255,255,0.92)' }}>
                {supportPlan.name}
              </h3>
            </div>

            {/* Prijs */}
            <div className="mb-6 pb-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="text-[22px] font-bold" style={{ color: 'rgba(255,255,255,0.82)' }}>
                {supportPlan.price}
              </p>
              <p className="text-[12px] mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                {supportPlan.subnote}
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {supportPlan.features.map((f) => (
                <FeatureItem key={f} label={f} featured={false} />
              ))}
            </ul>

            {/* CTA */}
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-[14px] font-semibold"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color:      'rgba(255,255,255,0.8)',
                border:     '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {supportPlan.cta}
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>


      </div>
    </section>
  )
}
