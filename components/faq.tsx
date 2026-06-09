'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Is €1.000 + €300 per kwartaal niet veel voor iets dat misschien niet werkt?',
    a: 'Als je gemiddeld 1 op 3 offertes binnenhaalt en 2 uur per offerte verliest, verdient het systeem zichzelf snel terug. Bereken je eigen tijdverlies via de calculator hierboven. Werkt het na de eerste maand niet naar wens? Dan sturen we bij tot het klopt.',
  },
  {
    q: 'Hoe werkt de calculator precies?',
    a: 'De bouwheer vult op jouw website een aantal gerichte vragen in: type werk, oppervlakte, timing en budget. Op basis daarvan berekent de calculator automatisch een richtprijs. Die richtprijs ziet de bouwheer meteen. Jij ontvangt alle ingevulde gegevens rechtstreeks in je mailbox.',
  },
  {
    q: 'Is dit maatwerk of een standaard tool?',
    a: 'Volledig maatwerk. Elke calculator wordt gebouwd op basis van jouw offerteproces, jouw prijzen en jouw vakgebied. Een dakwerker krijgt andere vragen dan een loodgieter of elektricien. Er is geen standaard template die we gewoon installeren.',
  },
  {
    q: 'Mijn klanten zijn niet zo digitaal. Werkt dit wel voor mij?',
    a: 'De meeste bouwondernemers denken dat. Maar iemand die een nieuwe badkamer wil of zijn dak wil laten vernieuwen, zoekt eerst online. Als jij daar een richtprijs aanbiedt en de concurrent niet, weet je wie ze bellen. De drempel om een calculator in te vullen is lager dan bellen.',
  },
  {
    q: 'Wat als de richtprijs te laag of te hoog ligt?',
    a: 'De richtprijs is geen vaste offerte. Het is een indicatie die de bouwheer een idee geeft van de grootteorde. Jij bepaalt zelf hoe nauw de marge is. Bij de start overlopen we samen jouw prijzen zodat de richtprijzen altijd realistisch zijn.',
  },
  {
    q: 'Werkt dit ook als mijn website weinig bezoekers heeft of slecht werkt?',
    a: 'De calculator kwalificeert het verkeer dat al op je website komt. Hij zorgt niet voor meer bezoekers en heeft geen perfecte website nodig. Weinig websiteverkeer? Dan is de eerste stap het systeem goed laten werken op wat er al is. Daarna kan je met advertenties of content meer bezoekers naar een werkend systeem sturen.',
  },
  {
    q: 'Moeten jullie langskomen?',
    a: 'Voor de kennismaking en het in kaart brengen van jouw offerteproces komen we graag langs. De volledige installatie en verdere optimalisatie gebeuren daarna op afstand.',
  },
  {
    q: 'Hoe snel staat dit live?',
    a: 'Gemiddeld 2 tot 3 weken van eerste gesprek tot live systeem. Dit hangt ook af van hoe snel we jouw werkwijze samen kunnen overlopen.',
  },
  {
    q: 'Blijft de calculator werken als ik later stop met de samenwerking?',
    a: 'De calculator blijft werken zolang de kwartaalvergoeding actief is. Die dekt hosting, updates en onderhoud. Stop je met de samenwerking? Dan bespreken we samen wat de beste overgang is voor jouw situatie.',
  },
]

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={`rounded-xl border transition-all duration-300 overflow-hidden ${
        isOpen
          ? 'border-accent/25 bg-surface-1'
          : 'border-border-default bg-surface-1 hover:border-border-strong'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 p-6 text-left"
        aria-expanded={isOpen}
      >
        <span className={`text-[15px] font-semibold leading-snug transition-colors ${isOpen ? 'text-text-primary' : 'text-text-secondary'}`}>
          {q}
        </span>
        <div
          className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 mt-0.5 ${
            isOpen ? 'bg-accent/20 rotate-180' : 'bg-white/[0.05]'
          }`}
        >
          <ChevronDown className={`w-4 h-4 transition-colors ${isOpen ? 'text-accent' : 'text-text-muted'}`} />
        </div>
      </button>

      {isOpen && (
        <div className="px-6 pb-6">
          <div className="h-px bg-border-subtle mb-5" />
          <div className="space-y-3">
            {a.split('\n\n').map((para, i) => (
              <p key={i} className="text-[14px] text-text-muted leading-relaxed">{para}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 lg:py-24 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr,1.8fr] gap-16 xl:gap-20">
          {/* Left */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[11px] font-semibold tracking-[0.15em] text-accent uppercase mb-4">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight leading-tight text-balance">
              Veelgestelde vragen
            </h2>
            <p className="mt-5 text-[15px] text-text-muted leading-relaxed">
              Staat je vraag er niet bij? Stel ze via{' '}
              <a href="mailto:info@boeckbuild.be" className="text-accent hover:text-accent/80 transition-colors">info@boeckbuild.be</a>
              {' '}of plan een gesprek.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-[13px] font-semibold text-accent hover:text-accent/80 transition-colors"
            >
              Plan een gesprek
            </a>
          </div>

          {/* Right */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
