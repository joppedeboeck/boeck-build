/* ─── Systeem preview sectie ─────────────────────── */

export default function SystemPreview() {
  return (
    <section className="py-32 lg:py-44 relative overflow-hidden">

      {/* Toprand */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 40%, rgba(255,255,255,0.06) 60%, transparent)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-14 xl:gap-20 items-center">

          {/* ── LINKS — iframe + disclaimer ────────── */}
          <div className="w-full">
            <div
              className="w-full rounded-2xl overflow-hidden"
              style={{
                height: '620px',
                position: 'relative',
                boxShadow: '0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)',
              }}
            >
              <iframe
                src="https://v0-roof-quote-funnel.vercel.app/"
                title="Richtprijscalculator preview"
                loading="lazy"
                style={{
                  width:           '142.86%',
                  height:          '886px',
                  border:          'none',
                  display:         'block',
                  transformOrigin: 'top left',
                  transform:       'scale(0.7)',
                }}
              />
            </div>

            {/* Disclaimer — begrensd tot breedte iframe-kolom */}
            <p className="text-[12px] leading-relaxed mt-4 text-center" style={{ color: 'rgba(255,255,255,0.28)' }}>
              Dit is een voorbeeld voor een dakwerker. De calculator wordt volledig op maat gebouwd voor jouw vakgebied.
            </p>
          </div>

          {/* ── RECHTS — tekst ─────────────────────── */}
          <div className="lg:pl-4">

            {/* Label */}
            <p
              className="text-[10px] font-bold tracking-[0.22em] uppercase mb-5"
              style={{ color: 'rgba(255,71,0,0.55)' }}
            >
              Het systeem
            </p>

            {/* Kop */}
            <h2
              className="font-bold text-white tracking-tight mb-8 whitespace-nowrap"
              style={{ fontSize: 'clamp(1.4rem, 2vw, 2rem)', lineHeight: '1.3' }}
            >
              Een richtprijscalculator die voor jou filtert.<br />
              Nog voor je tijd verliest.
            </h2>

            {/* Alinea's */}
            <div className="space-y-5">

              {/* Blok 1 */}
              <div style={{ lineHeight: '1.7' }}>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>De bouwheer vult zelf zijn project in op jouw website.</p>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Hij krijgt meteen een richtprijs te zien.</p>
              </div>

              {/* Blok 2 */}
              <div style={{ lineHeight: '1.7' }}>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Jij ontvangt zijn gegevens, projectinfo en budget.</p>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Eén belletje van twee minuten.</p>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Wie niet serieus is, haakt zelf af.</p>
              </div>

              {/* Blok 3 */}
              <div style={{ lineHeight: '1.7' }}>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Geen plaatsbezoek. Geen offerte.</p>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Tenzij jij beslist dat het de moeite waard is.</p>
              </div>

              {/* Blok 4 */}
              <div style={{ lineHeight: '1.7' }}>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>En het werkt ook de andere kant op.</p>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Mensen die anders nooit belden, vragen nu toch een richtprijs.</p>
                <p className="text-[14.5px]" style={{ color: 'rgba(255,255,255,0.52)' }}>Jij volgt op. Zij worden koper.</p>
              </div>

              {/* Accent — wit, bold */}
              <p className="text-[15px] font-bold" style={{ color: 'rgba(255,255,255,0.9)' }}>
                Minder tijdverlies. Meer omzet.
              </p>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
