/* ─── Joppe quote blok ───────────────────────────── */

export default function JoppeIntro() {
  return (
    <section className="relative overflow-hidden" style={{ paddingTop: '72px', paddingBottom: '72px' }}>

      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
        }}
      />

      <div style={{ maxWidth: '800px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
        <div className="flex gap-6">

          {/* Oranje verticale lijn */}
          <div
            className="flex-shrink-0"
            style={{
              width: '3px',
              borderRadius: '2px',
              background: 'linear-gradient(to bottom, #FF4700, rgba(255,71,0,0.25))',
            }}
          />

          {/* Quote inhoud */}
          <div>
            <p
              className="italic leading-relaxed"
              style={{
                fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)',
                color: 'rgba(255,255,255,0.82)',
                marginBottom: '1.25rem',
                textWrap: 'pretty' as React.CSSProperties['textWrap'],
              }}
            >
              &ldquo;Ik zat week na week offertes te maken die nergens toe leidden.<br />
              Bouwheren die een prijs vroegen alsof het gratis advies was.<br />
              Op een moment dacht ik: dit kan niet de normale gang van zaken zijn.<br />
              Dit is op te lossen.&rdquo;
            </p>

            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)' }}>
              <span style={{ fontWeight: 700, color: 'rgba(255,255,255,0.65)' }}>Joppe De Boeck</span>
              {', oprichter Boeck & Build'}
            </p>
          </div>

        </div>
      </div>

    </section>
  )
}
