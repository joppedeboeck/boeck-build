'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

const steps = [
  {
    number: '01',
    title: 'Zie het systeem live in actie.',
    description:
      'We komen langs of plannen een videogesprek en tonen je live hoe het werkt voor een bedrijf zoals het jouwe. Geen verplichtingen. Als het niks voor jou is, zeg je dat gewoon.',
    tags: ['Gratis demo', 'Kennismakingsgesprek'],
  },
  {
    number: '02',
    title: 'We leren jouw bedrijf kennen.',
    description:
      'We overlopen samen hoe jij offertes maakt, welke prijzen je hanteert en hoe je klanten binnenkomen. Zonder die info bouwen we niks.',
    tags: ['Intakegesprek', 'Procesanalyse'],
  },
  {
    number: '03',
    title: 'Jouw calculator wordt gebouwd.',
    description:
      'Elke vraag, elke prijs, elke stap afgestemd op jouw vakgebied en jouw manier van werken.',
    tags: ['Maatwerk', 'Op maat gebouwd'],
  },
  {
    number: '04',
    title: 'Het systeem staat live. Aanvragen komen binnen.',
    description:
      'We zetten alles live op je bestaande website. Nieuwe aanvragen komen rechtstreeks in jouw mailbox. Jij hoeft niks te doen.',
    tags: ['Website-integratie', 'E-mailnotificaties'],
  },
  {
    number: '05',
    title: 'Na livegang blijven we bijsturen.',
    description:
      'Moet er iets aangepast worden? Dan doen we dat. Het systeem wordt beter naarmate het meer aanvragen verwerkt.',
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

    const containerTop    = stepsRef.current.getBoundingClientRect().top + window.scrollY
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
       Een kaart verschijnt zodra de lijn het
       bolletje van die stap bereikt.
       lineProgress × containerHeight = lijnpositie
       in pixels vanaf de bovenkant van de container.
       Vergelijk dit met de absolute positie van het
       midden van elk bolletje.                       */
    setVisible((prev) => {
      const next = new Set(prev)

      nodeRefs.current.forEach((node, i) => {
        if (!node) return
        const nodeRect   = node.getBoundingClientRect()
        const nodeCenter = nodeRect.top + window.scrollY + nodeRect.height / 2
        // Relatieve positie van het bolletje (0 = top container, 1 = bottom)
        const nodeRelPos = (nodeCenter - containerTop) / containerHeight
        if (progress >= nodeRelPos) next.add(steps[i].number)
      })

      if (bottomRef.current) {
        const rect       = bottomRef.current.getBoundingClientRect()
        const cardTop    = rect.top + window.scrollY
        // Trigger zodra de lijn de bovenrand van het vakje bereikt
        const cardRelPos = (cardTop - containerTop) / containerHeight
        if (progress >= cardRelPos) next.add('bottom')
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
    <section id="hoe-het-werkt-detail" className="py-16 lg:py-24 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-semibold tracking-[0.15em] text-accent uppercase mb-4">
            Het proces
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
            <span className="block">In 2 tot 3 weken staat de calculator</span>
            <span className="block">live op jouw website.</span>
          </h2>
          <p className="mt-5 text-[16px] text-text-muted max-w-lg mx-auto leading-relaxed">
            Jij levert de info, wij bouwen de rest.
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

          {/* Pulse keyframes */}
          <style>{`
            @keyframes cardGlowPulse {
              0%   { box-shadow: 0 0 0 0 rgba(255,71,0,0.45), 0 0 32px rgba(255,71,0,0.07); border-color: rgba(255,71,0,0.25); }
              45%  { box-shadow: 0 0 0 12px rgba(255,71,0,0), 0 0 56px rgba(255,71,0,0.32); border-color: rgba(255,71,0,0.75); }
              100% { box-shadow: 0 0 36px rgba(255,71,0,0.13); border-color: rgba(255,71,0,0.35); }
            }
          `}</style>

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

                      <p className="text-[14px] leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.65)' }}>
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

          {/* Bottom — emotionele afsluiter, binnen stepsRef zodat lijn erdoor loopt */}
          <div
            ref={bottomRef}
            className="mt-20 max-w-xl mx-auto relative z-10"
            style={{
              opacity:    visible.has('bottom') ? 1 : 0,
              transform:  visible.has('bottom') ? 'translateY(0px)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}
          >
            <div
              className="rounded-2xl p-8 border text-center"
              style={{
                background: 'linear-gradient(135deg, rgba(255,71,0,0.06) 0%, transparent 60%), #111111',
                borderColor: 'rgba(255,71,0,0.25)',
                animation: visible.has('bottom') ? 'cardGlowPulse 1.4s ease-out forwards' : 'none',
              }}
            >
              <h3 className="text-[20px] font-bold text-text-primary leading-tight mb-4">
                Het systeem werkt. Jij wint je tijd terug.
              </h3>
              <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.68)' }}>
                Geen nutteloze plaatsbezoeken meer. Geen offertes voor mensen die toch nooit kopen. Jij beslist welke aanvragen de moeite waard zijn. En de rest van je tijd? Die is van jou.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
