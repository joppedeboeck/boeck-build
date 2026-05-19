import { ArrowRight } from 'lucide-react'
import CalculatorPreview from '@/components/calculator-preview'

/* ─── "nooit" accent ─────────────────────────────────── */
function NooitAccent() {
  return (
    <span className="relative inline-block">
      <span style={{ color: '#FF4700' }}>nooit</span>
      <svg
        aria-hidden
        className="absolute left-0 pointer-events-none overflow-visible"
        style={{ bottom: '-5px', width: '100%', height: '6px' }}
        viewBox="0 0 100 6"
        preserveAspectRatio="none"
      >
        <path
          d="M1 4.5 C30 1.5, 70 1.5, 99 4.5"
          stroke="#FF4700"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
      </svg>
    </span>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Achtergrond */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 0%, rgba(255,71,0,0.06) 0%, transparent 58%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage:
            'radial-gradient(ellipse 70% 65% at 50% 38%, black 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 65% at 50% 38%, black 0%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pt-40 pb-28">
        <div className="grid lg:grid-cols-[1fr_1.08fr] gap-14 xl:gap-20 items-center">

          {/* Links */}
          <div className="space-y-10">
            <div className="space-y-6">

              {/*
                ── Headline ────────────────────────────────────────
                Elke regel is een display:block span — zo wordt de
                regelbreuk op ALLE schermbreedtes gegarandeerd:

                  Regel 1 → "Stop met offertes maken"
                  Regel 2 → "voor mensen die nooit"
                  Regel 3 → "gingen kopen."
              */}
              <h1
                className="font-bold text-white tracking-tight"
                style={{ fontSize: 'clamp(2.1rem, 3.75vw, 3.3rem)', lineHeight: '1.09' }}
              >
                <span className="block whitespace-nowrap">
                  Stop met offertes maken
                </span>
                <span className="block whitespace-nowrap">
                  voor mensen die <NooitAccent />
                </span>
                <span className="block">
                  gingen kopen.
                </span>
              </h1>

              <p
                className="leading-relaxed font-normal"
                style={{
                  fontSize: 'clamp(0.97rem, 1.3vw, 1.13rem)',
                  color:    'rgba(255,255,255,0.42)',
                  maxWidth: '390px',
                }}
              >
                Kwalificeer aanvragen vóór je tijd verliest
                aan offertes en plaatsbezoeken.
              </p>
            </div>

            {/* Knoppen */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#tijdverlies-calc"
                className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-[15px] text-[14.5px] font-semibold text-white rounded-[14px]"
                style={{
                  background: 'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
                  boxShadow:  '0 4px 22px rgba(255,71,0,0.35)',
                }}
              >
                Bereken uw tijdverlies
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#hoe-het-werkt"
                className="btn-secondary inline-flex items-center justify-center gap-2 px-7 py-[15px] text-[14.5px] font-semibold rounded-[14px]"
                style={{
                  color:      'rgba(255,255,255,0.55)',
                  background: 'rgba(255,255,255,0.04)',
                  border:     '1px solid rgba(255,255,255,0.09)',
                }}
              >
                Bekijk demo
              </a>
            </div>
          </div>

          {/* Rechts — calculator */}
          <div className="flex justify-center lg:justify-end items-center">
            <div className="w-full max-w-[420px] xl:max-w-[440px]">
              <CalculatorPreview />
            </div>
          </div>

        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0A0A0A 0%, transparent 100%)' }}
      />
    </section>
  )
}
