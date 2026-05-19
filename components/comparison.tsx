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
    <div className="relative flex gap-[14px]">

      {/* Connector — absoluut, van cirkel-onderkant tot volgende cirkel-bovenkant */}
      {!isLast && (
        <div
          className="absolute pointer-events-none"
          style={{
            left:   '17px',   // horizontaal midden van 35px cirkel
            top:    '43px',   // mt-1(4) + cirkel(35) + gap(4)
            bottom: '-4px',   // 4px voorbij container, zodat lijn aansluit op mt-1 van volgende cirkel
            width:  '1px',
            ...connectorStyle,
          }}
        />
      )}

      {/* ── Cirkel ───────────────────────── */}
      <div className="flex-shrink-0" style={{ width: '35px' }}>
        <div
          className="mt-1 w-[35px] h-[35px] rounded-full flex items-center justify-center text-[11px] font-bold"
          style={circleStyle}
        >
          {step}
        </div>
      </div>

      {/* ── Inhoud ───────────────────────── */}
      <div className="pb-9 min-w-0 flex-1">
        <p
          className="text-[13.5px] font-semibold leading-snug"
          style={{ color: isOld ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.92)' }}
        >
          {label}
        </p>
        <p
          className="text-[12px] mt-1 leading-relaxed"
          style={{ color: isOld ? 'rgba(255,255,255,0.52)' : 'rgba(255,255,255,0.58)' }}
        >
          {sub}
        </p>
      </div>
    </div>
  )
}

/* ─── Hoofdcomponent ─────────────────────────────── */
export default function Comparison() {
  return (
    <section id="hoe-het-werkt" className="py-32 lg:py-44 relative overflow-hidden">

      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">

        {/* ── Header ────────────────────────────────── */}
        <div className="text-center mb-20 lg:mb-28">
          <p
            className="text-[10px] font-bold tracking-[0.22em] uppercase mb-6"
            style={{ color: 'rgba(255,71,0,0.55)' }}
          >
            Het systeem
          </p>

          <h2
            className="font-bold tracking-tight"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)', lineHeight: '1.1' }}
          >
            <span className="block text-white">Meer leads is niet de oplossing.</span>
            <span className="block mt-1" style={{ color: 'rgba(255,255,255,0.28)' }}>
              Een beter systeem wel.
            </span>
          </h2>

          <div className="mt-6 mx-auto" style={{ maxWidth: '460px' }}>
            <p className="whitespace-nowrap" style={{ fontSize: 'clamp(0.88rem, 1.1vw, 0.98rem)', color: 'rgba(255,255,255,0.42)', lineHeight: '1.7' }}>
              De meeste bouwbedrijven hebben geen leadprobleem.
            </p>
            <p className="whitespace-nowrap" style={{ fontSize: 'clamp(0.88rem, 1.1vw, 0.98rem)', color: 'rgba(255,255,255,0.42)', lineHeight: '1.7' }}>
              Ze hebben een kwalificatieprobleem.
            </p>
          </div>
        </div>

        {/* ── Kolomlabels ───────────────────────────── */}
        <div className="grid lg:grid-cols-2 mb-10 lg:mb-12 gap-12 lg:gap-16 xl:gap-24">
          <div>
            <p className="text-[18px] font-bold" style={{ color: 'rgba(230,80,80,0.82)' }}>
              Zo werkt het nu
            </p>
          </div>
          <div className="hidden lg:block">
            <p className="text-[18px] font-bold" style={{ color: 'rgba(52,195,90,0.82)' }}>
              Met het Boeck &amp; Build systeem
            </p>
          </div>
        </div>

        {/* ── Twee kolommen ──────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-start">

          {/* ── LINKS ─────────────────────────────── */}
          <div>
            <Step side="old" step={1}
              label="Offerteaanvraag klant"
              sub="Via website, telefoon, mail,..."
            />
            <Step side="old" step={2}
              label="Plaatsbezoek of offertevoorbereiding"
              sub="Je investeert tijd zonder te weten hoe serieus de aanvraag is."
            />
            <Step side="old" step={3}
              label="Offerte opmaken"
              sub="Uren werk zonder zekerheid over budget of intentie."
            />
            <Step side="old" step={4}
              label="Offerte versturen"
              sub="Pas na verzending wordt duidelijk of de klant echt geïnteresseerd is."
            />
            <Step side="old" step={5}
              label="Prijsvergelijking door de klant"
              sub="Veel klanten reageren niet meer of vergelijken enkel op prijs."
            />
            <Step side="old" step={6}
              label="Hetzelfde proces herhaalt zich"
              sub="Je ontdekt pas achteraf of het de moeite waard was."
              isLast
            />

          </div>

          {/* ── RECHTS ────────────────────────────── */}
          <div>

            <div className="lg:hidden mb-8">
              <p className="text-[18px] font-bold" style={{ color: 'rgba(52,195,90,0.82)' }}>
                Met het Boeck &amp; Build systeem
              </p>
            </div>

            <Step side="new" step={1}
              label="Bouwheer komt op website"
              sub="Wil offerte aanvragen en ziet de calculator."
            />
            <Step side="new" step={2}
              label="Bouwheer vult calculator in"
              sub="Richtprijs en gegevens opgeslagen."
            />
            <Step side="new" step={3}
              label="Kwalificatie & filtering"
              sub="Budget en interesse worden sneller zichtbaar."
            />
            <Step side="new" step={4}
              label="Gerichte offerte opmaken"
              sub="Enkel bij duidelijkheid: plaatsbezoek of offertevoorbereiding."
            />
            <Step side="new" step={5}
              label="Gerichte opvolging"
              sub="Opvolging van de verstuurde offertes."
            />
            <Step side="new" step={6}
              label="Meer winstgevende projecten"
              sub="Meer kwalitatieve aanvragen, minder nutteloze uren."
              isLast
            />

          </div>
        </div>

        {/* ── Onderste noot ─────────────────────────── */}
        <div className="mt-20 lg:mt-24 text-center">
          <p className="text-[11.5px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Het systeem werkt onafhankelijk van je aanwezigheid —{' '}
            <span style={{ color: 'rgba(255,255,255,0.38)' }}>24/7, ingebouwd in je website.</span>
          </p>
        </div>

      </div>
    </section>
  )
}
