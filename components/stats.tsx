'use client'

import { useState, useMemo, useRef } from 'react'

/* ─── Helpers ────────────────────────────────────── */
const fmtEuro = (n: number) =>
  '€ ' + new Intl.NumberFormat('nl-BE', { maximumFractionDigits: 0 }).format(Math.round(n))

const fmtNum = (n: number) =>
  new Intl.NumberFormat('nl-BE', { maximumFractionDigits: 0 }).format(Math.round(n))

/* ─── Ratio opties ───────────────────────────────── */
const RATIO_OPTS = [
  { label: '1 op 2', waste: 1 / 2 },
  { label: '1 op 3', waste: 2 / 3 },
  { label: '1 op 4', waste: 3 / 4 },
  { label: '1 op 5', waste: 4 / 5 },
  { label: 'Eigen %', waste: null },
]

/* ─── Segmented knop ─────────────────────────────── */
function Seg({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-2 rounded-lg text-[12px] font-semibold select-none whitespace-nowrap flex-1"
      style={{
        background: active ? 'rgba(255,71,0,0.13)' : 'rgba(255,255,255,0.04)',
        border:     active ? '1px solid rgba(255,71,0,0.4)'  : '1px solid rgba(255,255,255,0.08)',
        color:      active ? '#FF5A1F'                        : 'rgba(255,255,255,0.4)',
        boxShadow:  active ? '0 0 12px rgba(255,71,0,0.1)'   : 'none',
        transition: 'all 0.13s ease',
      }}
      onMouseEnter={(e) => {
        if (!active) {
          const el = e.currentTarget as HTMLElement
          el.style.background   = 'rgba(255,71,0,0.07)'
          el.style.borderColor  = 'rgba(255,71,0,0.22)'
          el.style.color        = 'rgba(255,100,40,0.75)'
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          const el = e.currentTarget as HTMLElement
          el.style.background   = 'rgba(255,255,255,0.04)'
          el.style.borderColor  = 'rgba(255,255,255,0.08)'
          el.style.color        = 'rgba(255,255,255,0.4)'
        }
      }}
    >
      {label}
    </button>
  )
}

/* ─── Input veld ─────────────────────────────────── */
function CalcInput({
  prefix, suffix, value, placeholder, onChange, min, max,
}: {
  prefix?: string; suffix?: string; value: string; placeholder: string
  onChange: (v: string) => void; min?: number; max?: number
}) {
  return (
    <div className="relative flex items-center">
      {prefix && (
        <span className="absolute left-3.5 text-[14px] font-medium pointer-events-none select-none"
          style={{ color: 'rgba(255,255,255,0.3)' }}>
          {prefix}
        </span>
      )}
      <input
        type="number"
        className="calc-input w-full"
        style={{ paddingLeft: prefix ? '30px' : undefined, paddingRight: suffix ? '44px' : undefined }}
        value={value}
        placeholder={placeholder}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
      />
      {suffix && (
        <span className="absolute right-3.5 text-[13px] font-medium pointer-events-none select-none"
          style={{ color: 'rgba(255,255,255,0.28)' }}>
          {suffix}
        </span>
      )}
    </div>
  )
}

/* ─── Veld wrapper ───────────────────────────────── */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2.5">
      <p className="text-[12.5px] font-semibold" style={{ color: 'rgba(255,255,255,0.7)' }}>
        {label}
      </p>
      {children}
    </div>
  )
}

/* ─── Hoofdcomponent ─────────────────────────────── */
export default function Stats() {
  const [offertes,  setOffertes]  = useState('60')
  const [ratioKey,  setRatioKey]  = useState('1 op 3')
  const [customPct, setCustomPct] = useState('30')
  const [uren,      setUren]      = useState('3')
  const [minuten,   setMinuten]   = useState('0')
  const [tarief,    setTarief]    = useState('60')
  const [pulse,      setPulse]      = useState(false)
  const [showResult, setShowResult] = useState(false)
  const calcRef = useRef<HTMLDivElement>(null)

  const ratio = RATIO_OPTS.find((o) => o.label === ratioKey) ?? RATIO_OPTS[1]

  const result = useMemo(() => {
    const a = Math.max(1, parseInt(offertes) || 0)
    const u = Math.max(0, parseInt(uren) || 0)
    const m = Math.max(0, Math.min(59, parseInt(minuten) || 0))
    const t = parseFloat(tarief) || 0
    const tijdPerOfferte = u + m / 60

    const waste = ratio.waste !== null
      ? ratio.waste
      : Math.min(0.99, Math.max(0, (parseFloat(customPct) || 0) / 100))

    const nutteloos    = Math.round(a * waste)
    const uren_verloren = nutteloos * tijdPerOfferte
    const kost_jaar    = uren_verloren * t
    const werkdagen    = Math.round(uren_verloren / 8)

    return {
      nutteloos,
      uren_verloren: Math.round(uren_verloren),
      kost_jaar,
      werkdagen,
      hasData: a > 0 && tijdPerOfferte > 0 && t > 0,
    }
  }, [offertes, ratio, customPct, uren, minuten, tarief])

  return (
    <section id="resultaten" className="py-16 lg:py-24 relative overflow-hidden">

      {/* Toprand */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.055) 40%, rgba(255,255,255,0.055) 60%, transparent)',
        }}
      />

      {/* Subtiele glow rechts richting calculator */}
      <div
        className="absolute pointer-events-none"
        style={{
          inset: 0,
          background:
            'radial-gradient(ellipse 50% 60% at 72% 55%, rgba(255,71,0,0.03) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-16 lg:gap-20 xl:gap-28 items-start">

          {/* ══ LINKS — emotionele uitleg ══════════ */}
          <div className="lg:pt-2">

            {/* Label + titel */}
            <p
              className="text-[10px] font-bold tracking-[0.22em] uppercase mb-5"
              style={{ color: 'rgba(255,71,0,0.55)' }}
            >
              De verborgen kost
            </p>

            <h2
              className="font-bold text-white tracking-tight mb-6"
              style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', lineHeight: '1.1', fontFeatureSettings: '"liga" 0' }}
            >
              <span className="block sm:whitespace-nowrap">Hoeveel uren verdwijnen er</span>
              <span className="block sm:whitespace-nowrap mt-1" style={{ color: 'rgba(255,255,255,0.28)' }}>
                in offertes die niets opleveren?
              </span>
            </h2>

            {/* Uitleg alinea's */}
            <div className="mb-10">

              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                10u, 20u, 30u per maand?
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                Er vraagt iemand een offerte aan.
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                Je rijdt erheen.<br />
                Meet op.<br />
                Steekt werk in de offerte.<br />
                Stuurt hem op.
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                Één week gaat voorbij.<br />
                Een maand gaat voorbij en nog altijd niks.
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                Je volgt op met een telefoontje.<br />
                En dan: &quot;ik heb het goedkoper gevonden.&quot;
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                Weer tijd verspild aan een offerte die niks opleverde.
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                En dan begin je te rekenen.<br />
                Hoeveel van je aanvragen koopt effectief? 1 op 3? 1 op 4?
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1rem' }}>
                Het enige wat groeit zijn je verloren uren.<br />
                En de frustratie die daarmee komt.
              </p>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                Het probleem is niet dat je te weinig aanvragen krijgt.<br />
                <strong style={{ color: 'rgba(255,255,255,0.88)', fontWeight: 700 }}>
                  Het probleem is dat je te laat weet welke de moeite waard zijn.
                </strong>
              </p>

            </div>


          </div>

          {/* ══ RECHTS — grote calculator ══════════ */}
          <div
            ref={calcRef}
            className="rounded-2xl overflow-hidden"
            style={{
              background:  'linear-gradient(180deg, #131315 0%, #0e0e10 100%)',
              border:      pulse ? '1px solid rgba(255,71,0,0.6)' : '1px solid rgba(255,71,0,0.22)',
              boxShadow:   pulse
                ? '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 0 40px rgba(255,71,0,0.35)'
                : '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 0 32px rgba(255,71,0,0.08)',
              transition:  'border 0.3s ease, box-shadow 0.3s ease',
            }}
          >
            {/* Titelbalk */}
            <div
              className="px-7 py-6 text-center"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-[15px] font-bold" style={{ color: 'rgba(255,255,255,0.88)' }}>
                Bereken jouw jaarlijks tijdverlies.
              </p>
              <p className="text-[12px] mt-1" style={{ color: 'rgba(255,255,255,0.38)' }}>
                Vul hieronder jouw situatie in.
              </p>
            </div>

            {/* Formulier */}
            <div className="px-7 py-6 space-y-5">

              <Field label="Hoeveel offertes maak je gemiddeld per jaar?">
                <CalcInput
                  value={offertes} placeholder="100" min={1} max={500}
                  onChange={setOffertes}
                />
              </Field>

              <Field label="Hoeveel offertes haal je gemiddeld binnen?">
                <div className="flex gap-1.5 flex-wrap">
                  {RATIO_OPTS.map((o) => (
                    <Seg
                      key={o.label}
                      label={o.label}
                      active={ratioKey === o.label}
                      onClick={() => setRatioKey(o.label)}
                    />
                  ))}
                </div>
                {ratioKey === 'Eigen %' && (
                  <div className="mt-2">
                    <CalcInput
                      suffix="%" value={customPct} placeholder="30" min={1} max={99}
                      onChange={setCustomPct}
                    />
                  </div>
                )}
              </Field>

              <Field label="Tijd per offerte (incl. plaatsbezoek & opvolging)">
                <div className="grid grid-cols-2 gap-2">
                  <CalcInput suffix="uur" value={uren}    placeholder="2"  min={0} max={40} onChange={setUren} />
                  <CalcInput suffix="min" value={minuten} placeholder="0"  min={0} max={59} onChange={setMinuten} />
                </div>
              </Field>

              <Field label="Wat is je gemiddeld uurtarief?">
                <CalcInput prefix="€" value={tarief} placeholder="100" min={10} max={999} onChange={setTarief} />
              </Field>

            </div>

            {/* Scheidingslijn */}
            <div className="mx-7" style={{ height: '1px', background: 'rgba(255,255,255,0.05)' }} />

            {/* Knop + Resultaten */}
            <div className="px-7 py-6">
              {!showResult ? (
                <button
                  type="button"
                  onClick={() => setShowResult(true)}
                  className="w-full py-4 rounded-xl text-[14px] font-semibold text-white"
                  style={{
                    background: 'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
                    boxShadow:  '0 4px 20px rgba(255,71,0,0.3)',
                    border:     'none',
                    cursor:     'pointer',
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
                    el.style.boxShadow = '0 4px 20px rgba(255,71,0,0.3)'
                  }}
                >
                  Bereken mijn tijdverlies
                </button>
              ) : result.hasData ? (
                <>
                  {/* Hoofdresultaat */}
                  <div
                    className="rounded-xl px-4 py-3 mb-4 text-center"
                    style={{
                      background: 'rgba(255,71,0,0.06)',
                      border:     '1px solid rgba(255,71,0,0.11)',
                      boxShadow:  '0 0 16px rgba(255,71,0,0.04)',
                    }}
                  >
                    <p className="text-[9px] font-semibold uppercase tracking-[0.12em] mb-0.5"
                      style={{ color: 'rgba(255,120,60,0.5)' }}>
                      je verliest jaarlijks ongeveer
                    </p>
                    <p
                      className="font-bold leading-none"
                      style={{
                        fontSize:             'clamp(1.7rem, 3vw, 2.2rem)',
                        background:           'linear-gradient(135deg, #FF4700 0%, #FF7A45 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor:  'transparent',
                        backgroundClip:       'text',
                      }}
                    >
                      {fmtEuro(result.kost_jaar)}
                    </p>
                    <p className="text-[11px] mt-1 leading-snug" style={{ color: 'rgba(255,255,255,0.35)' }}>
                      aan offertewerk voor klanten die nooit kopen.
                    </p>
                  </div>

                  {/* Secondaire statistieken */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: fmtNum(result.uren_verloren), label: 'verloren uren' },
                      { value: fmtNum(result.nutteloos),     label: 'nutteloze offertes' },
                      { value: fmtNum(result.werkdagen),     label: 'werkdagen verloren' },
                    ].map(({ value, label }) => (
                      <div
                        key={label}
                        className="rounded-lg px-3 py-3 text-center"
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border:     '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        <p className="text-[18px] font-bold tabular-nums" style={{ color: 'rgba(255,255,255,0.82)' }}>
                          {value}
                        </p>
                        <p className="text-[10.5px] mt-0.5 leading-snug" style={{ color: 'rgba(255,255,255,0.60)' }}>
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div
                  className="rounded-xl px-5 py-6 text-center"
                  style={{
                    background: 'rgba(255,255,255,0.025)',
                    border:     '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <p className="text-[12.5px]" style={{ color: 'rgba(255,255,255,0.22)' }}>
                    Vul de velden in om je tijdverlies te berekenen.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
