const logos = [
  'Van den Berg Bouw',
  'Verstraeten & Zonen',
  'De Groot Renovatie',
  'Maes Construct',
  'Peeters Bouwgroep',
  'Willems & Partners',
  'Janssen Bouw',
  'Claes Renovatie',
]

export default function Logos() {
  return (
    <section className="py-16 border-t border-border-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-[11px] font-semibold tracking-[0.15em] text-text-faint uppercase mb-10">
          Vertrouwd door bouwbedrijven in België en Nederland
        </p>

        {/* Scrolling logo strip */}
        <div className="relative overflow-hidden">
          <div className="flex gap-16 animate-scroll" style={{ width: 'max-content' }}>
            {[...logos, ...logos].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="flex items-center justify-center flex-shrink-0 px-6"
              >
                <span className="text-[15px] font-semibold text-text-faint/60 hover:text-text-muted transition-colors duration-300 whitespace-nowrap tracking-tight">
                  {name}
                </span>
              </div>
            ))}
          </div>

          {/* Edge fades */}
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-surface-0 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-surface-0 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
