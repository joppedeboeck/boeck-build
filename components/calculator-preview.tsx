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
        <p className="text-[9.5px] leading-snug" style={{ color: 'rgba(255,255,255,0.2)' }}>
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
  const [aanvragen,  setAanvragen]  = useState('15')
  const [ratioKey,   setRatioKey]   = useState('1 op 3')
  const [customPct,  setCustomPct]  = useState('30')
  const [uren,       setUren]       = useState('2')
  const [minuten,    setMinuten]    = useState('30')
  const [uurtarief,  setUurtarief]  = useState('150')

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
        : Math.min(0.99, Math.max(0, (parseFloat(customPct) || 0) / 100))

    const nutteloos     = a * waste
    const uursMaand     = nutteloos * totaalTijd
    const kostMaand     = uursMaand * t
    const kostJaar      = kostMaand * 12
    const werkdagenJaar = Math.round((uursMaand * 12) / 8)

    return { nutteloos: Math.round(nutteloos * 10) / 10, uursMaand: Math.round(uursMaand), kostMaand, kostJaar, werkdagenJaar, hasData: a > 0 && totaalTijd > 0 && t > 0 }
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
            <p className="text-[11px] text-white/22 font-medium mx-auto tracking-wide">
              Bereken uw tijdverlies
            </p>
          </div>

          {/* Formulier */}
          <div className="px-5 pt-4 pb-3 space-y-3.5">

            <Field label="Offerteaanvragen per maand" helper="Gemiddeld aantal aanvragen per maand.">
              <PrefixInput value={aanvragen} placeholder="15" min={1} max={200} onChange={setAanvragen} />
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
          <div className="px-5 pt-4 pb-5 space-y-2.5">
            {results.hasData ? (
              <>
                {/* ── Kaart 1: Jaarlijkse kost (hoofdresultaat) ── */}
                <div
                  className="rounded-xl px-4 py-3.5"
                  style={{
                    background: 'rgba(255,71,0,0.07)',
                    border:     '1px solid rgba(255,71,0,0.16)',
                  }}
                >
                  {/* Klein label */}
                  <p
                    className="text-[9.5px] font-semibold uppercase tracking-[0.1em] mb-1.5"
                    style={{ color: 'rgba(255,120,60,0.65)' }}
                  >
                    Geschat jaarlijks tijdverlies
                  </p>
                  {/* Groot getal */}
                  <p
                    className="font-bold leading-none tabular-nums"
                    style={{
                      fontSize:             'clamp(1.75rem, 3vw, 2rem)',
                      background:           'linear-gradient(135deg, #FF4700 0%, #FF7A45 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor:  'transparent',
                      backgroundClip:       'text',
                    }}
                  >
                    {fmtEuro(results.kostJaar)}
                  </p>
                  {/* Subtekst */}
                  <p
                    className="text-[10.5px] mt-1.5 leading-snug"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    aan offertewerk voor klanten die nooit kochten.
                  </p>
                </div>

                {/* ── Kaart 2: Werkdagen ── */}
                <div
                  className="rounded-xl px-4 py-3.5"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border:     '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <p
                    className="font-bold leading-none tabular-nums"
                    style={{ fontSize: 'clamp(1.5rem, 2.5vw, 1.75rem)', color: 'rgba(255,255,255,0.85)' }}
                  >
                    {results.werkdagenJaar} werkdagen
                  </p>
                  <p
                    className="text-[10.5px] mt-1.5 leading-snug"
                    style={{ color: 'rgba(255,255,255,0.3)' }}
                  >
                    verloren aan nutteloze offertes per jaar.
                  </p>
                </div>

                {/* ── Ondersteunende tekst ── */}
                <p
                  className="text-center text-[11px] tabular-nums"
                  style={{ color: 'rgba(255,255,255,0.25)' }}
                >
                  ≈ {fmtEuro(results.kostMaand)} per maand
                </p>
              </>
            ) : (
              <div
                className="rounded-xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.22)' }}>
                  Vul de velden in om uw tijdverlies te berekenen.
                </p>
              </div>
            )}

            {/* CTA */}
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-[12px] text-[13px] font-bold text-white"
              style={{
                background: 'linear-gradient(135deg, #FF4700 0%, #e03e00 100%)',
                boxShadow:  '0 4px 18px rgba(255,71,0,0.32)',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-2px)'
                el.style.boxShadow = '0 8px 28px rgba(255,71,0,0.52)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = '0 4px 18px rgba(255,71,0,0.32)'
              }}
            >
              Zo stoppen we dit tijdverlies
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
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
