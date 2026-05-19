'use client'

import { useState, useMemo } from 'react'
import { ArrowRight } from 'lucide-react'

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
  const [offertes,  setOffertes]  = useState('100')
  const [ratioKey,  setRatioKey]  = useState('1 op 3')
  const [customPct, setCustomPct] = useState('30')
  const [uren,      setUren]      = useState('2')
  const [minuten,   setMinuten]   = useState('0')
  const [tarief,    setTarief]    = useState('100')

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
    <section id="resultaten" className="py-32 lg:py-44 relative overflow-hidden">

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
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.85rem)', lineHeight: '1.1' }}
            >
              <span className="block whitespace-nowrap">Hoeveel uren verdwijnen er</span>
              <span className="block whitespace-nowrap mt-1" style={{ color: 'rgba(255,255,255,0.28)' }}>
                in offertes die niets opleveren?
              </span>
            </h2>

            {/* Uitleg alinea's */}
            <div className="mb-10">

              {/* Eerste zin — wit, bold */}
              <p className="text-[15px] font-bold leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.88)' }}>
                Het probleem is niet dat je te weinig aanvragen krijgt.
              </p>

              {/* Tweede zin */}
              <p className="text-[14.5px] leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.46)' }}>
                Je ontdekt te laat of iemand écht wou kopen.
              </p>

              {/* Drie "Na..." regels — dicht op elkaar */}
              <div className="mb-5" style={{ lineHeight: '1.65' }}>
                <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.38)' }}>Na een plaatsbezoek dat je zelf regelde.</p>
                <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.38)' }}>Na uren offertewerk dat je 's avonds deed.</p>
                <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.38)' }}>Na een opvolging die nergens toe leidde.</p>
              </div>

              {/* "En pas dan weet je de koopintentie." */}
              <p className="text-[14.5px] leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.46)' }}>
                En pas dan weet je de koopintentie.
              </p>

              {/* Marketingbureau-blok — dicht op elkaar */}
              <div className="mb-5" style={{ lineHeight: '1.65' }}>
                <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.38)' }}>Elk marketingbureau belooft hetzelfde: meer leads, meer omzet.</p>
                <p className="text-[14px]" style={{ color: 'rgba(255,255,255,0.38)' }}>Maar niemand focust op hoeveel tijd je eigenlijk weggooit.</p>
              </div>

              {/* Losse slotzin */}
              <p className="text-[14px] leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.38)' }}>
                Het enige wat groeit, zijn je verloren uren en het geld dat je er nooit voor kreeg.
              </p>

              {/* Afsluitende twee zinnen — groter, wit, bold */}
              <p
                className="font-bold leading-snug mb-3 whitespace-nowrap"
                style={{ fontSize: 'clamp(1rem, 1.25vw, 1.1rem)', color: 'rgba(255,255,255,0.88)' }}
              >
                Het draait niet om méér aanvragen.
              </p>
              <p
                className="font-bold leading-snug whitespace-nowrap"
                style={{ fontSize: 'clamp(1rem, 1.25vw, 1.1rem)', color: 'rgba(255,255,255,0.55)' }}
              >
                Het draait om sneller weten welke aanvragen de moeite waard zijn.
              </p>

            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-6 px-7 py-[15px] rounded-[14px] text-[14px] font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
                boxShadow:  '0 4px 20px rgba(255,71,0,0.28)',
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
                el.style.boxShadow = '0 4px 20px rgba(255,71,0,0.28)'
              }}
            >
              Bekijk hoe het anders kan
              <ArrowRight className="w-4 h-4" />
            </a>

          </div>

          {/* ══ RECHTS — grote calculator ══════════ */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #131315 0%, #0e0e10 100%)',
              border:     '1px solid rgba(255,255,255,0.07)',
              boxShadow:  '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset',
            }}
          >
            {/* Titelbalk */}
            <div
              className="px-7 py-6 text-center"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-[15px] font-bold" style={{ color: 'rgba(255,255,255,0.88)' }}>
                Bereken je jaarlijks tijdverlies
              </p>
              <p className="text-[12px] mt-1" style={{ color: 'rgba(255,255,255,0.38)' }}>
                Vul je situatie in — het resultaat verschijnt direct.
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

              <Field label="Hoeveel tijd kost één offerte gemiddeld? (incl. plaatsbezoek & opvolging)">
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

            {/* Resultaten */}
            <div className="px-7 py-6">
              {result.hasData ? (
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
                        <p className="text-[10.5px] mt-0.5 leading-snug" style={{ color: 'rgba(255,255,255,0.28)' }}>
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
