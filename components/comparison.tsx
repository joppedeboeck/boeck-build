/* ─── Systeem vergelijking — procesdiagram ────────── */

/* ── Stap ────────────────────────────────────────── */
function Step({
  step, label, sub, isLast = false, side,
}: {
  step: number; label: string; sub: string
  isLast?: boolean; side: 'old' | 'new'
}) {
  const isOld = side === 'old'

  const connectorStyle: React.CSSProperties = isOld
    ? {
        background: `repeating-linear-gradient(
          to bottom,
          rgba(210,50,50,0.24) 0px, rgba(210,50,50,0.24) 4px,
          transparent 4px, transparent 9px
        )`,
      }
    : {
        background: 'linear-gradient(to bottom, rgba(52,168,83,0.2), rgba(52,168,83,0.02))',
      }

  const circleStyle: React.CSSProperties = isOld
    ? {
        background: 'rgba(210,50,50,0.06)',
        border:     '1.5px solid rgba(210,50,50,0.22)',
        color:      'rgba(230,75,75,0.52)',
      }
    : {
        background: 'rgba(52,168,83,0.05)',
        border:     '1.5px solid rgba(52,168,83,0.18)',
        color:      'rgba(58,185,88,0.6)',
      }

  return (
    <div className="flex gap-[14px] items-stretch">

      {/* ── Cirkel + verticale lijn ──────── */}
      <div className="flex flex-col items-center flex-shrink-0" style={{ width: '24px' }}>
        <div
          className="w-[24px] h-[24px] rounded-full flex items-center justify-center text-[9px] font-semibold flex-shrink-0"
          style={circleStyle}
        >
          {step}
        </div>
        {!isLast && (
          <div
            className="flex-1 mt-1"
            style={{ width: '1px', ...connectorStyle }}
          />
        )}
      </div>

      {/* ── Inhoud ───────────────────────── */}
      <div className="pb-9 min-w-0 flex-1">
        <p
          className="text-[13.5px] font-semibold leading-snug"
          style={{ color: isOld ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.92)', marginTop: '3px' }}
        >
          {label}
        </p>
        <p
          className="text-[12px] mt-1 leading-relaxed"
          style={{ color: isOld ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.72)' }}
        >
          {sub}
        </p>
      </div>
    </div>
  )
}

/* ── Step data ───────────────────────────────────── */
const OLD_STEPS = [
  { step: 1, label: 'Bouwheer vraagt een offerte aan.',     sub: 'Je weet niet of dit een serieuze koper is of iemand die gewoon even een prijs wil.' },
  { step: 2, label: 'Jij investeert tijd in de offerte.',   sub: 'Plaatsbezoek, opmeten, offertewerk. Zonder te weten of het iets oplevert.' },
  { step: 3, label: 'Jij maakt de offerte op.',             sub: 'Uren werk naast je eigenlijke job.' },
  { step: 4, label: 'Jij verstuurt de offerte.',            sub: 'En dan wachten. Vaak hoor je niks meer.' },
  { step: 5, label: 'De bouwheer vergelijkt op prijs.',     sub: "Als je al iets hoort, is het: 'ik heb het goedkoper gevonden.'" },
  { step: 6, label: 'De volgende aanvraag komt binnen.',    sub: 'Zelfde tijd. Zelfde frustratie. Zelfde resultaat.' },
]

const NEW_STEPS = [
  { step: 1, label: 'Bouwheer vraagt een richtprijs aan.',              sub: 'Hij vult zelf zijn project in en krijgt meteen een richtprijs te zien.' },
  { step: 2, label: 'Hij vult zelf zijn project in en krijgt meteen een richtprijs.', sub: 'Jij hoeft niks te doen.' },
  { step: 3, label: 'Jij krijgt een melding op je gsm.',               sub: 'Alle info al zichtbaar voor je belt.' },
  { step: 4, label: 'Jij belt met alle info in handen.',               sub: 'Budget, timing en intentie al zichtbaar voor het gesprek.' },
  { step: 5, label: 'Niet serieus? Stopt hier.',                       sub: 'Geen plaatsbezoek. Geen offerte. Geen tijdverlies.' },
  { step: 6, label: 'Serieus? Dan pas ga jij je tijd investeren.',     sub: 'Alleen in aanvragen die de moeite waard zijn.' },
]

/* ─── Hoofdcomponent ─────────────────────────────── */
export default function Comparison() {
  return (
    <section id="hoe-het-werkt" className="py-16 lg:py-24 relative overflow-hidden">

      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">

        {/* ── Header — zichtbaar op beide breakpoints ── */}
        <div className="text-center mb-12 lg:mb-16">
          <p
            className="text-[10px] font-bold tracking-[0.22em] uppercase mb-6"
            style={{ color: 'rgba(255,71,0,0.55)' }}
          >
            Het systeem
          </p>

          <h2
            className="font-bold tracking-tight"
            style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', lineHeight: '1.1' }}
          >
            <span className="block text-white">Je hebt geen leadprobleem.</span>
            <span className="block mt-1" style={{ color: 'rgba(255,255,255,0.28)' }}>
              Je hebt een filterprobleem.
            </span>
          </h2>

          <div className="mt-6 mx-auto text-center" style={{ maxWidth: '700px' }}>
            <p style={{ fontSize: 'clamp(0.93rem, 1.1vw, 0.98rem)', color: 'rgba(255,255,255,0.65)', lineHeight: '1.8', marginBottom: '0.75rem' }}>
              Elke week komen aanvragen binnen van mensen die gewoon even een prijs willen weten.
            </p>
            <p style={{ fontSize: 'clamp(0.93rem, 1.1vw, 0.98rem)', color: 'rgba(255,255,255,0.62)', lineHeight: '1.8' }}>
              Jij rijdt erheen, meet op en steekt uren in een offerte, zonder de koopintentie te weten.
            </p>
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            MOBILE layout — groepen per kant
            Verborgen op lg en groter
        ══════════════════════════════════════════════ */}
        <div className="lg:hidden space-y-2">

          {/* Rode groep */}
          <p className="text-[18px] font-bold mb-5" style={{ color: 'rgba(230,80,80,0.82)' }}>
            Zo gaat het nu
          </p>
          {OLD_STEPS.map((s, i) => (
            <Step
              key={s.step}
              side="old"
              step={s.step}
              label={s.label}
              sub={s.sub}
              isLast={i === OLD_STEPS.length - 1}
            />
          ))}

          {/* Visuele scheiding */}
          <div className="py-4">
            <div className="h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </div>

          {/* Groene groep */}
          <p className="text-[18px] font-bold mb-5" style={{ color: 'rgba(52,195,90,0.82)' }}>
            Zo kan het zijn
          </p>
          {NEW_STEPS.map((s, i) => (
            <Step
              key={s.step}
              side="new"
              step={s.step}
              label={s.label}
              sub={s.sub}
              isLast={i === NEW_STEPS.length - 1}
            />
          ))}
        </div>

        {/* ══════════════════════════════════════════════
            DESKTOP layout — twee kolommen naast elkaar
            Verborgen op mobile
        ══════════════════════════════════════════════ */}
        <div className="hidden lg:block">

          {/* Kolomlabels */}
          <div className="grid lg:grid-cols-2 gap-x-12 lg:gap-x-16 xl:gap-x-24 mb-10 lg:mb-12">
            <div>
              <p className="text-[18px] font-bold" style={{ color: 'rgba(230,80,80,0.82)' }}>
                Zo gaat het nu
              </p>
            </div>
            <div>
              <p className="text-[18px] font-bold" style={{ color: 'rgba(52,195,90,0.82)' }}>
                Zo kan het zijn
              </p>
            </div>
          </div>

          {/* Interleaved grid */}
          <div className="grid lg:grid-cols-2 gap-x-12 lg:gap-x-16 xl:gap-x-24">
            {OLD_STEPS.map((o, i) => {
              const n = NEW_STEPS[i]
              return (
                <>
                  <Step key={`old-${o.step}`} side="old" step={o.step} label={o.label} sub={o.sub} isLast={i === OLD_STEPS.length - 1} />
                  <Step key={`new-${n.step}`} side="new" step={n.step} label={n.label} sub={n.sub} isLast={i === NEW_STEPS.length - 1} />
                </>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
