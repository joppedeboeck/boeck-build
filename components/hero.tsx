import { ArrowRight } from 'lucide-react'
import CalculatorPreview from '@/components/calculator-preview'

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
      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 pt-40 pb-16">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-14 xl:gap-20 items-center">

          {/* Links */}
          <div className="space-y-10">
            <div className="space-y-6">

              {/* Pre-headline */}
              <p
                className="text-[9px] lg:text-[11px] font-bold tracking-[0.13em] lg:tracking-[0.22em] uppercase mb-4 text-center lg:text-left"
                style={{ color: 'rgba(255,71,0,0.55)' }}
              >
                Voor operationele bouwbedrijven met 3 tot 10 man
              </p>

              <h1
                className="font-bold text-white tracking-tight"
                style={{ fontSize: 'clamp(1.9rem, 4.8vw, 2.9rem)', lineHeight: '1.12' }}
              >
                <span className="block sm:whitespace-nowrap">Stop met tijd verliezen</span>
                <span className="block sm:whitespace-nowrap">aan offertes die{' '}
                  <span className="relative inline-block">
                    <span style={{ color: '#FF4700' }}>nergens</span>
                    <svg
                      aria-hidden
                      className="absolute left-0 pointer-events-none overflow-visible"
                      style={{ bottom: '-4px', width: '100%', height: '6px' }}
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
                </span>
                <span className="block sm:whitespace-nowrap">naartoe gaan.</span>
              </h1>

              <p
                className="leading-relaxed font-normal"
                style={{
                  fontSize: 'clamp(1.05rem, 1.3vw, 1.13rem)',
                  color:    'rgba(255,255,255,0.65)',
                  maxWidth: '520px',
                }}
              >
                Jij weet pas of iemand écht wil bouwen nadat je een plaatsbezoek hebt gedaan, uren werk in een offerte stak en drie keer hebt opgevolgd. Dat kan anders.
              </p>
            </div>

            {/* Knoppen */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#resultaten"
                className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-[15px] text-[14.5px] font-semibold text-white rounded-[14px]"
                style={{
                  background: 'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
                  boxShadow:  '0 4px 22px rgba(255,71,0,0.35)',
                }}
              >
                Bereken je tijdverlies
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
                Bekijk hoe het werkt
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
