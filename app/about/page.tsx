'use client'

import Nav from '@/components/nav'
import Footer from '@/components/footer'
import InzichtKaarten from '@/components/inzicht-kaarten'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

/* ─── Foto placeholder (fallback) ───────────────── */
function PhotoPlaceholder({ label = 'Foto' }: { label?: string }) {
  return (
    <div
      className="w-full rounded-2xl flex items-center justify-center"
      style={{
        background:  'rgba(255,255,255,0.03)',
        border:      '1px solid rgba(255,255,255,0.08)',
        aspectRatio: '4/3',
      }}
    >
      <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.2)' }}>{label}</p>
    </div>
  )
}

/* ─── CTA knop ───────────────────────────────────── */
function CTAButton() {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href="/#contact"
      className="inline-flex items-center gap-2 px-8 py-[15px] rounded-[14px] text-[14.5px] font-semibold text-white"
      style={{
        background:  'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
        boxShadow:   hovered ? '0 8px 28px rgba(255,71,0,0.45)' : '0 4px 20px rgba(255,71,0,0.28)',
        transform:   hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition:  'transform 0.15s ease, box-shadow 0.15s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      Plan een gesprek
      <ArrowRight className="w-4 h-4" />
    </a>
  )
}

/* ─── Pagina ─────────────────────────────────────── */
export default function OverOns() {
  return (
    <main className="relative bg-[#0A0A0A] overflow-x-hidden">
      <Nav />

      {/* ══ SECTIE 1 — Hero ══════════════════════════ */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden pt-32 pb-24">

        {/* Achtergrond glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 40% at 50% 0%, rgba(255,71,0,0.06) 0%, transparent 58%)',
          }}
        />
        {/* Dotpatroon */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:  'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize:   '44px 44px',
            maskImage:        'radial-gradient(ellipse 70% 65% at 50% 38%, black 0%, transparent 100%)',
            WebkitMaskImage:  'radial-gradient(ellipse 70% 65% at 50% 38%, black 0%, transparent 100%)',
          }}
        />

        <div className="relative w-full max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p
            className="text-[10px] font-bold tracking-[0.22em] uppercase mb-8"
            style={{ color: 'rgba(255,71,0,0.55)' }}
          >
            Over ons
          </p>

          <h1
            className="font-bold text-white tracking-tight"
            style={{ fontSize: 'clamp(2.1rem, 3.75vw, 3.3rem)', lineHeight: '1.09' }}
          >
            <span className="block sm:whitespace-nowrap">Als jobstudent zat ik offertes te maken</span>
            <span className="block sm:whitespace-nowrap">
              voor mensen die{' '}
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
              {' '}gingen kopen.
            </span>
          </h1>

          <p
            className="mt-7 leading-relaxed mx-auto"
            style={{
              fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
              color:    'rgba(255,255,255,0.46)',
              maxWidth: '520px',
            }}
          >
            Daarom begrijp ik wat jij elke maand meemaakt.
          </p>

          {/* Scroll knop */}
          <div className="mt-10 flex justify-center">
            <a
              href="#het-verhaal"
              className="inline-flex items-center gap-2 px-8 py-[15px] rounded-[14px] text-[14.5px] font-semibold text-white"
              style={{
                background:  'linear-gradient(135deg, #FF4700 0%, #d93e00 100%)',
                boxShadow:   '0 4px 20px rgba(255,71,0,0.28)',
                transition:  'transform 0.15s ease, box-shadow 0.15s ease',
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
              Dit is hoe het begon.
            </a>
          </div>
        </div>

        {/* Bodemverloop */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #0A0A0A 0%, transparent 100%)' }}
        />
      </section>

      {/* ══ SECTIE 2 — Het verhaal ═══════════════════ */}
      <section id="het-verhaal" className="py-24 lg:py-32 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-14 xl:gap-20 items-center">

            {/* Links — tekst */}
            <div>
              <p
                className="text-[10px] font-bold tracking-[0.22em] uppercase mb-10"
                style={{ color: 'rgba(255,71,0,0.55)' }}
              >
                Het verhaal
              </p>

              <div className="space-y-6 max-w-xl" style={{ fontSize: 'clamp(1rem, 1.3vw, 1.1rem)' }}>
                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.72)' }}>
                  Tijdens mijn jaren aan de hogeschool werkte ik bij Tom Bleys Woningventilatie.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Elke week hetzelfde.<br />
                  Plannen lezen.<br />
                  Materialen opzoeken.<br />
                  Offerte opstellen. Opsturen.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  En dan wachten...
                </p>

                <div>
                  <p className="leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.46)' }}>
                    Mijn baas zei het meermaals:
                  </p>
                  <p
                    className="leading-relaxed pl-4 border-l-2"
                    style={{ color: 'rgba(255,255,255,0.65)', borderColor: 'rgba(255,71,0,0.35)', fontStyle: 'italic' }}
                  >
                    &ldquo;Niet te nauwkeurig zijn. Je smijt hem toch de vuilbak in.&rdquo;
                  </p>
                </div>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  2 op 3 offertes verdwenen in de vuilbak.<br />
                  Maar je moet ze blijven maken.<br />
                  Want zonder offerte komt er niks binnen.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Ik paste mezelf aan. Werkte sneller. Leerde beter.<br />
                  Ging mee op de werf zodat ik begreep wat ik aan het schrijven was.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Maar de frustratie bleef.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Want de bouwheer vroeg een offerte aan alsof het gratis advies was.<br />
                  Vergeleek prijzen. En wij hadden al de moeite er ingestoken.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Ik ging horen bij andere bedrijven.<br />
                  Dakwerkers. Loodgieters. Elektriciens...
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Allemaal hetzelfde verhaal. Allemaal dezelfde frustratie.
                </p>

                <p className="font-semibold leading-relaxed" style={{ color: 'rgba(255,255,255,0.82)' }}>
                  Ik dacht: dit kan toch niet de normale gang van zaken zijn.
                </p>
              </div>
            </div>

            {/* Rechts — twee gestapelde foto's */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-[396px] flex flex-col gap-12">
                <img
                  src="/joppe-foto-bureau.png"
                  alt="Joppe De Boeck aan het bureau"
                  className="w-full rounded-2xl object-cover"
                  style={{
                    aspectRatio: '4/3',
                    border: '2px solid rgba(255,71,0,0.5)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                    filter: 'brightness(0.82) contrast(1.05)',
                  }}
                />
                <div className="flex justify-center">
                  <img
                    src="/joppe-boren-werf.jpg"
                    alt="Joppe De Boeck aan het werk op de werf"
                    className="rounded-2xl"
                    style={{
                      width: '75%',
                      border: '2px solid rgba(255,71,0,0.5)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                      filter: 'brightness(0.82) contrast(1.05)',
                    }}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ SECTIE 3 — Quote ═════════════════════════ */}
      <section className="py-20 lg:py-28 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
          }}
        />

        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          {/* Aanhalingsteken */}
          <p
            className="font-bold leading-none mb-6 select-none"
            style={{ fontSize: '5rem', color: '#FF4700', lineHeight: 1 }}
            aria-hidden
          >
            "
          </p>
          <blockquote
            className="font-semibold tracking-tight"
            style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.9rem)', color: 'rgba(255,255,255,0.88)', lineHeight: '1.45' }}
          >
            <span className="block">Een offerte maak je voor iemand die wil bouwen.</span>
            <span className="block">Niet voor prijsvergelijkers.</span>
          </blockquote>
        </div>
      </section>

      {/* ══ SECTIE 4 — Het inzicht ═══════════════════ */}
      <section className="py-24 lg:py-32 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 xl:gap-20 items-center">

            {/* Links — vergelijkingskaarten (op mobiel: onder de tekst) */}
            <div className="flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="w-full" style={{ maxWidth: '340px' }}>
                <InzichtKaarten />
              </div>
            </div>

            {/* Rechts — tekst (op mobiel: eerst) */}
            <div className="order-1 lg:order-2">
              <p
                className="text-[10px] font-bold tracking-[0.22em] uppercase mb-10"
                style={{ color: 'rgba(255,71,0,0.55)' }}
              >
                Het inzicht
              </p>

              <div className="space-y-6 max-w-xl" style={{ fontSize: 'clamp(1rem, 1.3vw, 1.1rem)' }}>
                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.72)' }}>
                  Ik begon te zoeken naar een oplossing.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Maar elk marketingbureau dat ik tegenkwam zei hetzelfde.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Meer leads. Meer advertenties. Meer verkeer.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Dat klinkt logisch. Tot je het doorrekent.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Want als je conversieratio niet verandert, verandert er niks.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Je haalt nog altijd 1 op 3 binnen.<br />
                  Alleen maak je nu drie keer zoveel offertes.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Drie keer zoveel ritten.<br />
                  Drie keer zoveel uren.<br />
                  Drie keer zoveel frustratie.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Meer verkeer naar een kapot systeem lost niks op.<br />
                  Het maakt het probleem groter.
                </p>

                <p className="font-semibold leading-relaxed" style={{ color: 'rgba(255,255,255,0.88)' }}>
                  Het lek dichten komt voor het water bijpompen.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ SECTIE 5 — De oplossing ══════════════════ */}
      <section className="py-24 lg:py-32 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">

            {/* Links — tekst (ongewijzigd) */}
            <div className="w-full lg:flex-none lg:w-[45%]">
              <p
                className="text-[10px] font-bold tracking-[0.22em] uppercase mb-10"
                style={{ color: 'rgba(255,71,0,0.55)' }}
              >
                De oplossing
              </p>

              <div className="space-y-6" style={{ fontSize: 'clamp(1rem, 1.3vw, 1.1rem)' }}>
                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.72)' }}>
                  In februari liep ik rond op de Reno &amp; Bouwbeurs.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Kijken wat bouwbedrijven tegenwoordig doen.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Tien minuten binnen en iets trok mijn aandacht.
                </p>

                <div>
                  <p className="leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.46)' }}>
                    Een dakwerkersbedrijf met een banner:
                  </p>
                  <p
                    className="leading-relaxed pl-4 border-l-2"
                    style={{ color: 'rgba(255,255,255,0.65)', borderColor: 'rgba(255,71,0,0.35)', fontStyle: 'italic' }}
                  >
                    &ldquo;Bereken hier de prijs van uw nieuwe dak.&rdquo;<br />
                    <span style={{ fontStyle: 'normal', color: 'rgba(255,255,255,0.46)' }}>Daaronder een tablet met een calculator.</span>
                  </p>
                </div>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Ik vulde mijn gegevens in.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Direct een richtprijs in mijn mailbox.<br />
                  Zonder dat iemand er moeite in moest steken.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  2 dagen later belden ze.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Ik antwoordde eerlijk.<br />
                  Ik was gewoon geïnteresseerd in een richtprijs.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Na één belletje wisten ze genoeg.<br />
                  Geen serieuze koper. Volgende.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Stel dat ik een offerte had aangevraagd in plaats van een richtprijs.<br />
                  Plaatsbezoek. Opmeten. Offerte opstellen. Opsturen.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Al dat werk voor dezelfde uitkomst.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  Geen offerte. Geen verloren uren.
                </p>

                <p className="font-semibold leading-relaxed" style={{ color: 'rgba(255,255,255,0.88)' }}>
                  De calculator filtert. De opvolging bevestigt.
                </p>

                <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                  Zo werkt een goed systeem.
                </p>
              </div>
            </div>

            {/* Rechts — flowchart afbeelding */}
            <div className="w-full lg:flex-none lg:w-[55%] lg:pt-4">
              <img
                src="/oplossing-flowchart.png"
                alt="De opvolging bevestigt — flowchart"
                style={{ width: '95%', height: 'auto', display: 'block', borderRadius: '16px' }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* ══ SECTIE 6 — Persoonlijke intro ════════════ */}
      <section className="py-24 lg:py-32 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14 xl:gap-20 items-center max-w-4xl">

            {/* Portretfoto — cirkel */}
            <div className="flex justify-center lg:justify-start">
              <img
                src="/foto-joppe.jpeg"
                alt="Joppe De Boeck"
                style={{
                  width:      '220px',
                  height:     '220px',
                  borderRadius: '50%',
                  objectFit:  'cover',
                  objectPosition: 'center top',
                  border:     '2px solid rgba(255,71,0,0.25)',
                  boxShadow:  '0 0 0 6px rgba(255,71,0,0.05), 0 8px 32px rgba(0,0,0,0.5)',
                }}
              />
            </div>

            {/* Tekst */}
            <div className="space-y-5">
              <div>
                <h3
                  className="font-bold text-white"
                  style={{ fontSize: 'clamp(1.4rem, 2vw, 1.8rem)', lineHeight: '1.2' }}
                >
                  Joppe De Boeck
                </h3>
                <p className="mt-1 text-[13px]" style={{ color: 'rgba(255,71,0,0.7)' }}>
                  Bachelor bouw. Postgraduaat Ondernemen.
                </p>
              </div>

              <p
                className="leading-relaxed"
                style={{ fontSize: 'clamp(0.97rem, 1.3vw, 1.05rem)', color: 'rgba(255,255,255,0.52)' }}
              >
                Ik maakte de offertes zelf.
              </p>
              <p
                className="leading-relaxed"
                style={{ fontSize: 'clamp(0.97rem, 1.3vw, 1.05rem)', color: 'rgba(255,255,255,0.52)' }}
              >
                Ik wil ervoor zorgen dat jij geen offertes meer maakt voor prijsvergelijkers.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ══ SECTIE 7 — CTA ═══════════════════════════ */}
      <section className="py-24 lg:py-32 relative">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
          }}
        />

        <div className="max-w-xl mx-auto px-6 lg:px-8 text-center">
          <p
            className="font-semibold mb-6"
            style={{ fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)', color: 'rgba(255,255,255,0.88)' }}
          >
            Klaar om te stoppen met tijd verliezen aan offertes die nergens naartoe gaan?
          </p>
          <p
            className="mb-6"
            style={{ fontSize: 'clamp(0.97rem, 1.3vw, 1.05rem)', color: 'rgba(255,255,255,0.46)' }}
          >
            Laat me je tonen hoe de calculator werkt voor jouw vakgebied.
          </p>
          <p
            className="mb-10"
            style={{ fontSize: 'clamp(0.97rem, 1.3vw, 1.05rem)', color: 'rgba(255,255,255,0.38)' }}
          >
            Als het iets voor jou is, win je uren terug elke week.<br />
            Als het niets is, heb je 20 minuten verloren.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </main>
  )
}
