'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

const steps = [
  {
    number: '01',
    title: 'Demo & kennismaking',
    description:
      'We tonen je live hoe het systeem werkt en wat je kan verwachten. Geen verplichtingen, geen verrassingen.',
    tags: ['Gratis demo', 'Kennismakingsgesprek'],
  },
  {
    number: '02',
    title: 'Jouw offerteproces in kaart',
    description:
      'Bij akkoord overlopen we samen hoe jij offertes maakt en welke prijzen je hanteert. Zo bouwen we iets dat écht past bij jouw manier van werken.',
    tags: ['Intakegesprek', 'Procesanalyse'],
  },
  {
    number: '03',
    title: 'Calculator op maat',
    description:
      'Op basis van jouw proces bouwen we de calculator. Volledig op maat, met persoonlijke touches waar nodig.',
    tags: ['Maatwerk', 'Op maat gebouwd'],
  },
  {
    number: '04',
    title: 'Installatie op jouw website',
    description:
      'We integreren de calculator in je bestaande website en koppelen alles aan je e-mail of CRM. Jij hoeft niets te doen.',
    tags: ['Website-integratie', 'E-mailnotificaties'],
  },
  {
    number: '05',
    title: 'Na livegang',
    description:
      'We laten je niet vallen. Moet er iets aangepast of geoptimaliseerd worden? Support en verdere optimalisatie zijn beschikbaar wanneer je dat nodig hebt.',
    tags: ['Support', 'Optimalisatie'],
  },
]

export default function HowItWorks() {
  const stepsRef  = useRef<HTMLDivElement>(null)
  const nodeRefs  = useRef<(HTMLDivElement | null)[]>([])
  const bottomRef = useRef<HTMLDivElement>(null)
  const [lineProgress, setLineProgress] = useState(0)
  const [visible, setVisible]           = useState<Set<string>>(new Set())

  const onScroll = useCallback(() => {
    if (!stepsRef.current) return

    const containerRect   = stepsRef.current.getBoundingClientRect()
    const containerTop    = containerRect.top + window.scrollY
    const containerHeight = stepsRef.current.offsetHeight
    const viewportCenter  = window.scrollY + window.innerHeight / 2

    /* ── Lijnvoortgang ──────────────────────────────
       De lijn vult zich op naarmate het midden van
       het scherm door de stappen-container scrollt. */
    const progress = Math.max(
      0,
      Math.min(1, (viewportCenter - containerTop) / containerHeight),
    )
    setLineProgress(progress)

    /* ── Stap zichtbaarheid ─────────────────────────
       Een stap wordt zichtbaar zodra het midden van
       zijn cijfer-node het midden van het scherm
       bereikt (window.innerHeight / 2).              */
    setVisible((prev) => {
      const next = new Set(prev)
      const mid  = window.innerHeight / 2

      nodeRefs.current.forEach((node, i) => {
        if (!node) return
        const rect   = node.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        if (center <= mid) next.add(steps[i].number)
      })

      if (bottomRef.current) {
        const rect = bottomRef.current.getBoundingClientRect()
        if (rect.top + rect.height / 2 <= mid) next.add('bottom')
      }

      return next
    })
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll() // initiële staat
    return () => window.removeEventListener('scroll', onScroll)
  }, [onScroll])

  return (
    <section id="hoe-het-werkt-detail" className="py-32 lg:py-40 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-accent uppercase mb-4">
            Het proces
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight max-w-xl mx-auto text-balance">
            Zo verloopt het proces
          </h2>
          <p className="mt-5 text-[16px] text-text-muted max-w-lg mx-auto leading-relaxed">
            Volledig ontzorgd. Jij focust op je werk, wij regelen de rest.
          </p>
        </div>

        {/* Steps */}
        <div ref={stepsRef} className="relative">

          {/* Grijze lijn — track */}
          <div
            className="absolute left-[28px] lg:left-1/2 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'rgba(255,255,255,0.07)', transform: 'translateX(-0.5px)' }}
          />

          {/* Oranje lijn — fill, schaalt mee met scroll */}
          <div
            className="absolute left-[28px] lg:left-1/2 top-0 w-px hidden sm:block pointer-events-none"
            style={{
              height:          '100%',
              transformOrigin: 'top center',
              transform:       `scaleY(${lineProgress})`,
              background:      'linear-gradient(to bottom, #FF4700 0%, rgba(255,71,0,0.35) 100%)',
              transition:      'transform 0.15s ease-out',
              translate:       '-0.5px',
            }}
          />

          <div className="space-y-6 lg:space-y-0">
            {steps.map((step, i) => {
              const isEven    = i % 2 === 0
              const isVisible = visible.has(step.number)

              return (
                <div
                  key={step.number}
                  className={`relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                    i > 0 ? 'lg:mt-[-40px]' : ''
                  }`}
                >
                  {/* Step card */}
                  <div
                    className={`${isEven ? 'lg:col-start-1' : 'lg:col-start-2'} relative`}
                    style={{
                      opacity:         isVisible ? 1 : 0,
                      transform:       isVisible ? 'translateY(0px)' : 'translateY(20px)',
                      transition:      'opacity 0.6s ease, transform 0.6s ease',
                    }}
                  >
                    <div
                      className="group rounded-2xl p-8 border border-border-default hover:border-accent/25 transition-all duration-300"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(255,255,255,0.025) 0%, transparent 60%), #111111',
                      }}
                    >
                      <div className="mb-4">
                        <span className="text-[11px] font-bold text-accent/60 tracking-widest uppercase">
                          Stap {step.number}
                        </span>
                        <h3 className="text-[20px] font-bold text-text-primary mt-1 leading-tight">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-[14px] text-text-muted leading-relaxed mb-4">
                        {step.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-surface-2 border border-border-subtle text-[11px] text-text-muted font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Cijfer-node op de lijn */}
                  <div
                    ref={(el) => { nodeRefs.current[i] = el }}
                    className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        background:  '#0A0A0A',
                        border:      `2px solid ${isVisible ? '#FF4700' : 'rgba(255,71,0,0.2)'}`,
                        boxShadow:   isVisible ? '0 0 14px rgba(255,71,0,0.35)' : 'none',
                        transition:  'border-color 0.5s ease, box-shadow 0.5s ease',
                      }}
                    >
                      <span
                        className="text-[12px] font-bold"
                        style={{
                          color:      isVisible ? '#FF4700' : 'rgba(255,71,0,0.28)',
                          transition: 'color 0.5s ease',
                        }}
                      >
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  {/* Lege kolom voor afwisselende layout */}
                  <div className={isEven ? 'hidden lg:block' : 'hidden lg:block lg:col-start-1 lg:row-start-1'} />
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div
          ref={bottomRef}
          className="mt-20 max-w-xl mx-auto rounded-2xl bg-surface-1 border border-border-default p-6 text-center"
          style={{
            opacity:    visible.has('bottom') ? 1 : 0,
            transform:  visible.has('bottom') ? 'translateY(0px)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <p className="text-[15px] font-semibold text-text-primary mb-1">
            Gemiddelde doorlooptijd: 2 tot 3 weken.
          </p>
          <p className="text-[13px] text-text-muted">
            Van eerste gesprek tot live systeem op je website.
          </p>
        </div>

      </div>
    </section>
  )
}
