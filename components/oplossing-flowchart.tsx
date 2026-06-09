/* ─── Flowchart — De Oplossing ───────────────────── */

import { Phone, MessageCircle, Clock, FileText, UserX, UserCheck, ChevronDown, Laptop } from 'lucide-react'

/* ── Helpers ──────────────────────────────────────── */
const card = {
  background: 'linear-gradient(160deg, #1a1a1a 0%, #111 100%)',
  border:     '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  boxShadow:  '0 4px 20px rgba(0,0,0,0.35)',
}

const dashedCard = {
  background:   'rgba(255,255,255,0.025)',
  border:       '1.5px dashed rgba(255,255,255,0.14)',
  borderRadius: '14px',
}

function Arrow() {
  return (
    <div className="flex justify-center py-1">
      <ChevronDown style={{ color: '#FF4700', width: 20, height: 20 }} strokeWidth={2.5} />
    </div>
  )
}

function StepLabel({ text, sub }: { text: string; sub?: string }) {
  return (
    <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FF4700', lineHeight: 1.5 }}>
      {text}{sub && <><br />{sub}</>}
    </p>
  )
}

/* ── Hoofdcomponent ───────────────────────────────── */
export default function OplossingsFlowchart() {
  return (
    <div className="w-full">

      {/* Titel */}
      <div className="mb-6">
        <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,71,0,0.65)', marginBottom: '8px' }}>
          De oplossing
        </p>
        <p style={{ fontSize: 'clamp(1.25rem, 2vw, 1.5rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
          Zo werkt onze <span style={{ color: '#FF4700' }}>calculator</span>.
        </p>
      </div>

      {/* ── Stap 1 ── */}
      <div style={{ ...card, padding: '16px' }}>
        <StepLabel text="1. Klant vult" sub="calculator in" />
        <div className="mt-4 flex flex-col items-center">
          {/* Laptop illustratie */}
          <div style={{ width: '100%', maxWidth: '220px' }}>
            {/* Scherm */}
            <div
              style={{
                borderRadius: '8px 8px 0 0',
                background:   'rgba(255,255,255,0.05)',
                border:       '1.5px solid rgba(255,255,255,0.12)',
                borderBottom: 'none',
                padding:      '16px 14px',
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  borderRadius:  '7px',
                  background:    'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
                  padding:       '8px 14px',
                  fontSize:      '10px',
                  fontWeight:    700,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color:         '#fff',
                  textAlign:     'center',
                  boxShadow:     '0 2px 12px rgba(255,71,0,0.35)',
                }}
              >
                Bereken uw richtprijs
              </div>
            </div>
            {/* Laptop basis */}
            <div
              style={{
                height:          '10px',
                background:      'rgba(255,255,255,0.08)',
                borderRadius:    '0 0 4px 4px',
                border:          '1.5px solid rgba(255,255,255,0.12)',
                borderTop:       '1.5px solid rgba(255,255,255,0.04)',
              }}
            />
            <div
              style={{
                height:       '4px',
                background:   'rgba(255,255,255,0.04)',
                borderRadius: '0 0 6px 6px',
                width:        '60%',
                margin:       '0 auto',
              }}
            />
          </div>
        </div>
      </div>

      <Arrow />

      {/* ── Stap 2 ── */}
      <div style={{ ...card, padding: '16px', textAlign: 'center' }}>
        <StepLabel text="2. Klant krijgt" sub="een richtprijs" />
        <p style={{ fontSize: '32px', fontWeight: 800, color: '#FF4700', lineHeight: 1, margin: '10px 0 4px' }}>
          € 8.750
        </p>
        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>Richtprijs incl. btw</p>
      </div>

      <Arrow />

      {/* ── Stap 3 ── */}
      <div style={{ ...card, padding: '16px' }}>
        <StepLabel text="3. Korte opvolging" sub="(± 5 minuten)" />
        <div className="flex justify-center gap-4 mt-3">
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '10px', padding: '8px 14px',
            }}
          >
            <Phone style={{ width: 16, height: 16, color: '#FF4700' }} />
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)' }}>Bellen</span>
          </div>
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '10px', padding: '8px 14px',
            }}
          >
            <MessageCircle style={{ width: 16, height: 16, color: '#FF4700' }} />
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)' }}>Bericht</span>
          </div>
        </div>
      </div>

      {/* ── Splitsing pijlen ── */}
      <div className="flex justify-around py-1">
        <ChevronDown style={{ color: '#FF4700', width: 20, height: 20 }} strokeWidth={2.5} />
        <ChevronDown style={{ color: '#FF4700', width: 20, height: 20 }} strokeWidth={2.5} />
      </div>

      {/* ── Stap 4A en 4B naast elkaar ── */}
      <div className="grid grid-cols-2 gap-3">

        {/* 4A — Geen interesse */}
        <div>
          <div style={{ ...card, padding: '14px' }}>
            <StepLabel text="4A. Geen" sub="interesse" />
            <div className="flex justify-center mt-3 mb-2">
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(220,50,50,0.12)', border: '1.5px solid rgba(220,50,50,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserX style={{ width: 18, height: 18, color: 'rgba(220,80,80,0.75)' }} />
              </div>
            </div>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.38)', lineHeight: 1.5, textAlign: 'center' }}>
              Prijsvergelijker of geen budget.
            </p>
          </div>

          <Arrow />

          <div style={{ ...dashedCard, padding: '12px', textAlign: 'center' }}>
            <Clock style={{ width: 16, height: 16, color: 'rgba(255,71,0,0.70)', margin: '0 auto 6px' }} />
            <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,71,0,0.80)' }}>
              Geen verloren uren
            </p>
          </div>
        </div>

        {/* 4B — Serieus */}
        <div>
          <div style={{ ...card, padding: '14px' }}>
            <StepLabel text="4B. Serieuze" sub="interesse" />
            <div className="flex justify-center mt-3 mb-2">
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(52,168,83,0.10)', border: '1.5px solid rgba(52,168,83,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserCheck style={{ width: 18, height: 18, color: 'rgba(58,185,88,0.75)' }} />
              </div>
            </div>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.38)', lineHeight: 1.5, textAlign: 'center' }}>
              Alle info al binnen. Gerichte offerte.
            </p>
          </div>

          <Arrow />

          <div style={{ ...card, border: '1px solid rgba(255,71,0,0.20)', padding: '12px', textAlign: 'center' }}>
            <FileText style={{ width: 16, height: 16, color: '#FF4700', margin: '0 auto 6px' }} />
            <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#FF4700' }}>
              Gerichte offerte
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}
