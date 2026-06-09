'use client'

import { useState, useMemo, useCallback } from 'react'
import { ArrowRight } from 'lucide-react'

/* ─── Formatters ─────────────────────────────────── */
const fmtEuro = (n: number) =>
  '€ ' +
  new Intl.NumberFormat('nl-BE', { maximumFractionDigits: 0 }).format(Math.round(n))

/* ─── Ratio opties ───────────────────────────────── */
const RATIO_OPTS = [
  { label: '1 op 2', waste: 1 / 2 },
  { label: '1 op 3', waste: 2 / 3 },
  { label: '1 op 4', waste: 3 / 4 },
  { label: '1 op 5', waste: 4 / 5 },
  { label: 'Aangepast', waste: null },
]

/* ─── Field label kleur ──────────────────────────── */
// Warm, demped oranje — zichtbaar maar niet schreeuwend
const LABEL_COLOR = 'rgba(225, 125, 70, 0.78)'

/* ─── Segment button ─────────────────────────────── */
function Seg({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold select-none whitespace-nowrap"
      style={{
        background: active ? 'rgba(255,71,0,0.12)' : 'rgba(255,255,255,0.04)',
        border:     active ? '1px solid rgba(255,71,0,0.4)' : '1px solid rgba(255,255,255,0.08)',
        color:      active ? '#FF5A1F' : 'rgba(255,255,255,0.38)',
        boxShadow:  active ? '0 0 10px rgba(255,71,0,0.1)' : 'none',
        transition: 'all 0.13s ease',
      }}
      onMouseEnter={(e) => {
        if (!active) {
          const el = e.currentTarget as HTMLElement
          el.style.background   = 'rgba(255,255,255,0.07)'
          el.style.borderColor  = 'rgba(255,255,255,0.14)'
          el.style.color        = 'rgba(255,255,255,0.62)'
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          const el = e.currentTarget as HTMLElement
          el.style.background   = 'rgba(255,255,255,0.04)'
          el.style.borderColor  = 'rgba(255,255,255,0.08)'
          el.style.color        = 'rgba(255,255,255,0.38)'
        }
      }}
    >
      {label}
    </button>
  )
}

/* ─── Field wrapper ──────────────────────────────── */
function Field({ label, helper, children }: { label: string; helper?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <p
        className="text-[10px] font-semibold uppercase tracking-[0.1em] leading-none"
        style={{ color: LABEL_COLOR }}
      >
        {label}
      </p>
      {children}
      {helper && (
        <p className="text-[9.5px] leading-snug" style={{ color: 'rgba(255,255,255,0.55)' }}>
          {helper}
        </p>
      )}
    </div>
  )
}

/* ─── Input met prefix/suffix ────────────────────── */
function PrefixInput({
  prefix, suffix, value, placeholder, onChange, min, max,
}: {
  prefix?: string; suffix?: string; value: string; placeholder: string
  onChange: (v: string) => void; min?: number; max?: number
}) {
  return (
    <div className="relative flex items-center">
      {prefix && (
        <span
          className="absolute left-3 text-[13px] font-semibold pointer-events-none select-none"
          style={{ color: 'rgba(255,255,255,0.32)' }}
        >
          {prefix}
        </span>
      )}
      <input
        type="number"
        className="calc-input"
        style={{ paddingLeft: prefix ? '28px' : undefined, paddingRight: suffix ? '40px' : undefined }}
        value={value}
        placeholder={placeholder}
        min={min}
        max={max}
        onChange={(e) => onChange(e.target.value)}
      />
      {suffix && (
        <span
          className="absolute right-3 text-[12px] font-medium pointer-events-none select-none"
          style={{ color: 'rgba(255,255,255,0.28)' }}
        >
          {suffix}
        </span>
      )}
    </div>
  )
}

/* ─── Hoofdcomponent ─────────────────────────────── */
export default function CalculatorPreview() {
  const [aanvragen,  setAanvragen]  = useState('60')
  const [ratioKey,   setRatioKey]   = useState('1 op 3')
  const [customPct,  setCustomPct]  = useState('30')
  const [uren,       setUren]       = useState('3')
  const [minuten,    setMinuten]    = useState('0')
  const [uurtarief,  setUurtarief]  = useState('60')

  const activeRatio = RATIO_OPTS.find((o) => o.label === ratioKey) ?? RATIO_OPTS[1]

  const results = useMemo(() => {
    const a = Math.max(1, parseInt(aanvragen) || 0)
    const u = Math.max(0, parseInt(uren)      || 0)
    const m = Math.max(0, Math.min(59, parseInt(minuten) || 0))
    const t = parseFloat(uurtarief) || 0
    const totaalTijd = u + m / 60

    const waste =
      activeRatio.waste !== null
        ? activeRatio.waste
        : Math.min(0.99, Math.max(0, 1 - (parseFloat(customPct) || 0) / 100))

    const nutteloos     = a * waste          // verloren offertes per jaar
    const urenJaar      = nutteloos * totaalTijd
    const kostJaar      = urenJaar * t
    const werkdagenJaar = Math.floor(urenJaar / 8)
    const werkwekenRaw  = werkdagenJaar / 5
    const werkweken     = Math.round(werkwekenRaw * 2) / 2   // afgerond op 0,5

    return { nutteloos: Math.round(nutteloos * 10) / 10, urenJaar: Math.round(urenJaar), kostJaar, werkdagenJaar, werkweken, hasData: a > 0 && totaalTijd > 0 && t > 0 }
  }, [aanvragen, activeRatio, customPct, uren, minuten, uurtarief])

  const setRatio = useCallback((l: string) => setRatioKey(l), [])

  return (
    <div className="relative w-full" id="tijdverlies-calc">

      {/* Omgevingsgloed */}
      <div
        className="absolute -inset-8 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 65% at 55% 45%, rgba(255,71,0,0.065) 0%, transparent 70%)' }}
      />

      {/* Tablet bezel */}
      <div
        className="relative rounded-[26px] p-[9px] tablet-float"
        style={{
          background: 'linear-gradient(160deg, #242424 0%, #1a1a1a 100%)',
          border:     '1px solid rgba(255,255,255,0.09)',
          boxShadow:  '0 48px 96px rgba(0,0,0,0.75), 0 8px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.07)',
        }}
      >
        {/* Camera */}
        <div className="flex justify-center mb-2">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.14)' }} />
        </div>

        {/* Scherm */}
        <div
          className="calc-window rounded-[18px] overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #131315 0%, #0e0e10 100%)',
            border:     '1px solid rgba(255,255,255,0.055)',
            boxShadow:  'inset 0 1px 0 rgba(255,255,255,0.035)',
          }}
        >
          {/* Titelbalk */}
          <div className="flex items-center px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#28CA41]" />
            </div>
            <p className="text-[12px] font-semibold mx-auto tracking-wide" style={{ color: 'rgba(255,255,255,0.38)' }}>
              Hoeveel tijd gaat verloren aan prijsvergelijkers?
            </p>
          </div>

          {/* Formulier */}
          <div className="px-5 pt-4 pb-3 space-y-3.5">

            <Field label="Offerteaanvragen per jaar" helper="Gemiddeld aantal aanvragen per jaar.">
              <PrefixInput value={aanvragen} placeholder="60" min={1} max={999} onChange={setAanvragen} />
            </Field>

            <Field label="Hoeveel haalt u gemiddeld binnen?">
              <div className="flex gap-1.5 flex-wrap">
                {RATIO_OPTS.map((o) => (
                  <Seg key={o.label} label={o.label} active={ratioKey === o.label} onClick={() => setRatio(o.label)} />
                ))}
              </div>
              {ratioKey === 'Aangepast' && (
                <div className="mt-2">
                  <PrefixInput suffix="%" value={customPct} placeholder="30" min={1} max={99} onChange={setCustomPct} />
                </div>
              )}
            </Field>

            <Field label="Tijd per offerte & plaatsbezoek" helper="Inclusief bureelwerk, verplaatsing en opvolging.">
              <div className="grid grid-cols-2 gap-2">
                <PrefixInput suffix="uur" value={uren}    placeholder="2"  min={0} max={24} onChange={setUren} />
                <PrefixInput suffix="min" value={minuten} placeholder="30" min={0} max={59} onChange={setMinuten} />
              </div>
            </Field>

            <Field label="Gemiddeld uurtarief" helper="Geschatte waarde van uw werkuren.">
              <PrefixInput prefix="€" value={uurtarief} placeholder="150" min={10} max={999} onChange={setUurtarief} />
            </Field>
          </div>

          {/* Scheidingslijn */}
          <div className="mx-5" style={{ height: '1px', background: 'rgba(255,255,255,0.045)' }} />

          {/* Resultaten */}
          <div className="px-5 pt-4 pb-5">
            {results.hasData ? (
              <>
                {/* Oranje kaart — bedrag prominent */}
                <div
                  className="rounded-xl px-4 py-4 text-center"
                  style={{
                    background: 'rgba(255,71,0,0.07)',
                    border:     '1px solid rgba(255,71,0,0.16)',
                  }}
                >
                  <p
                    className="text-[9.5px] font-semibold uppercase tracking-[0.1em] mb-2"
                    style={{ color: 'rgba(255,120,60,0.65)' }}
                  >
                    Geschat jaarlijks tijdverlies
                  </p>
                  <p
                    className="font-bold leading-none tabular-nums"
                    style={{
                      fontSize:             'clamp(2.2rem, 3.8vw, 2.7rem)',
                      background:           'linear-gradient(135deg, #FF4700 0%, #FF7A45 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor:  'transparent',
                      backgroundClip:       'text',
                    }}
                  >
                    {fmtEuro(results.kostJaar)}
                  </p>
                  <p
                    className="text-[10px] mt-1.5 leading-snug"
                    style={{ color: 'rgba(255,255,255,0.80)' }}
                  >
                    aan offertewerk voor aanvragen die nooit klant werden
                  </p>
                </div>

                {/* Tijdsdetail — twee vakjes naast elkaar */}
                <div className="mt-2.5 flex gap-2">
                  {[
                    { value: `${results.urenJaar} uur`, label: 'verspild per jaar' },
                    { value: `${results.werkdagenJaar} werkdagen`, label: 'verloren per jaar' },
                  ].map(({ value, label }) => (
                    <div
                      key={label}
                      className="flex-1 rounded-xl px-3 py-3 text-center"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border:     '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <p className="font-semibold tabular-nums text-[13px]" style={{ color: 'rgba(255,255,255,0.75)' }}>
                        {value}
                      </p>
                      <p className="text-[9.5px] mt-0.5 leading-snug" style={{ color: 'rgba(255,255,255,0.72)' }}>
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div
                className="rounded-xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.22)' }}>
                  Vul de velden in om je tijdverlies te berekenen.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Home bar */}
        <div className="flex justify-center mt-2">
          <div className="w-12 h-[3px] rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }} />
        </div>
      </div>
    </div>
  )
}
