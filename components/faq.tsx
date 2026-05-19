'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Hoe werkt de calculator?',
    a: 'De bouwheer vult enkele gerichte vragen in op jouw website: type werk, oppervlakte, budget en timing. Op basis daarvan berekent de calculator automatisch een richtprijs. Die richtprijs ziet de bouwheer meteen. Jij ontvangt alle ingevulde gegevens rechtstreeks in je mailbox.',
  },
  {
    q: 'Is dit maatwerk?',
    a: 'Ja, volledig. We bouwen geen kant-en-klare tool maar een systeem op maat van jouw vakgebied, jouw projecten en jouw prijzen. De vragen en de richtprijsberekening worden volledig afgestemd op hoe jij werkt.',
  },
  {
    q: 'Voor welke bouwbedrijven werkt dit?',
    a: 'Dit systeem werkt voor operationele bouwbedrijven die regelmatig offerteaanvragen krijgen maar te veel tijd verliezen aan plaatsbezoeken en offertes die niets opleveren. Dakwerkers, loodgieters, elektriciens, ventilatiespecialisten en andere technische vakmannen die willen stoppen met tijd verspillen aan mensen die toch nooit gaan kopen.',
  },
  {
    q: 'Moeten jullie langskomen?',
    a: 'We komen het liefst persoonlijk langs voor de demo en het analyseren van jouw offerteproces. Zo leren we jouw manier van werken echt kennen. Liever online? Dat kan ook. De bouw en installatie van de calculator verlopen op afstand.',
  },
  {
    q: 'Kan dit gekoppeld worden aan CRM?',
    a: 'Ja, dat is mogelijk. Heb je al een CRM? Dan koppelen we de calculator daaraan. Heb je geen CRM? Dan zorgen we voor een eenvoudige opvolgstructuur zodat je leads makkelijk kan beheren.',
  },
  {
    q: 'Hoe snel staat dit live?',
    a: 'Gemiddeld 2 tot 3 weken. Van het eerste gesprek tot een live systeem op jouw website.',
  },
  {
    q: 'Wat doe ik met de leads die binnenkomen?',
    a: 'Bij BASIS ontvang je alle leadgegevens in je mailbox. We voorzien een opvolgtemplate zodat je weet hoe je warme leads het beste contacteert. Zelf nabellen verhoogt de conversie het meest.\n\nBij STRUCTUUR worden warme leads automatisch opgevolgd via WhatsApp of mail. Elke lead krijgt een fase zodat je in één oogopslag ziet wie klaar is om opgebeld te worden en wie nog warm gemaakt wordt. Een extra belletje blijft altijd de beste zet.',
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
    <section id="faq" className="py-32 lg:py-40 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr,2fr] gap-16 xl:gap-24">
          {/* Left */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[11px] font-semibold tracking-[0.15em] text-accent uppercase mb-4">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight leading-tight text-balance">
              Veelgestelde vragen
            </h2>
            <p className="mt-5 text-[15px] text-text-muted leading-relaxed">
              Staat je vraag er niet bij? Plan een gesprek en we beantwoorden alles persoonlijk.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-[13px] font-semibold text-accent hover:text-accent/80 transition-colors"
            >
              Plan een gesprek →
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
