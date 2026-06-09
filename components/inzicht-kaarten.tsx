/* ─── Statische vergelijkingskaarten — Het Inzicht ── */

const divider = (
  <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }} />
)

function Row({
  label,
  value,
  orange = false,
  bold = false,
  isLast = false,
}: {
  label:   string
  value:   string
  orange?: boolean
  bold?:   boolean
  isLast?: boolean
}) {
  return (
    <div
      className="flex justify-between items-center py-1.5"
      style={{ borderBottom: isLast ? 'none' : '1px solid rgba(255,255,255,0.05)' }}
    >
      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.42)' }}>{label}</span>
      <span
        style={{
          fontSize:   '15px',
          fontWeight: bold ? 700 : 500,
          color:      orange ? '#FF4700' : 'rgba(255,255,255,0.78)',
          whiteSpace: 'nowrap',
        }}
      >
        {value}
      </span>
    </div>
  )
}

function Card({
  title,
  sub,
  subOrange,
  rows,
}: {
  title:     string
  sub:       string
  subOrange: boolean
  rows:      { label: string; value: string; orange?: boolean; bold?: boolean }[]
}) {
  return (
    <div
      className="flex-1 rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: 'linear-gradient(160deg, #181818 0%, #111 100%)',
        border:     '1px solid rgba(255,255,255,0.08)',
        boxShadow:  '0 4px 24px rgba(0,0,0,0.4)',
      }}
    >
      {/* Header — gecentreerd */}
      <div className="px-5 pt-3 pb-2 text-center">
        <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.82)' }}>
          {title}
        </p>
        <p style={{ fontSize: '13px', marginTop: '4px', whiteSpace: 'nowrap', color: subOrange ? 'rgba(255,71,0,0.80)' : 'rgba(255,255,255,0.38)' }}>
          {sub}
        </p>
      </div>

      {divider}

      {/* Rijen */}
      <div className="px-5 pb-3 flex-1">
        {rows.map((row, i) => (
          <Row
            key={row.label}
            label={row.label}
            value={row.value}
            orange={row.orange}
            bold={row.bold}
            isLast={i === rows.length - 1}
          />
        ))}
      </div>
    </div>
  )
}

/* ─── Hoofdcomponent ─────────────────────────── */
export default function InzichtKaarten() {
  return (
    <div className="w-full">

      <div className="flex flex-col gap-3">

        {/* ── Linker kaart ── */}
        <Card
          title="Huidige situatie"
          sub="Zonder extra marketing"
          subOrange={false}
          rows={[
            { label: 'Offertes per jaar', value: '100' },
            { label: 'Conversieratio',    value: '1 op 3' },
            { label: 'Verloren offertes', value: '67' },
            { label: 'Verloren uren',     value: '200 uur' },
            { label: 'Verloren kost',     value: '€ 12.000' },
          ]}
        />

        {/* ── Pijl ── */}
        <div className="flex items-center justify-center gap-3 py-2">
          <span style={{ color: '#FF4700', fontWeight: 800, fontSize: '28px', lineHeight: 1 }}>3×</span>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,71,0,0.72)', lineHeight: 1.65 }}>
            meer offertes<br />meer verloren uren<br />meer verloren geld
          </div>
        </div>

        {/* ── Rechter kaart ── */}
        <Card
          title="Na meer marketing"
          sub="Meer verkeer, meer leads"
          subOrange={true}
          rows={[
            { label: 'Offertes per jaar', value: '300',      orange: true },
            { label: 'Conversieratio',    value: '1 op 3' },
            { label: 'Verloren offertes', value: '200',      orange: true },
            { label: 'Verloren uren',     value: '600 uur',  orange: true, bold: true },
            { label: 'Verloren kost',     value: '€ 36.000', orange: true, bold: true },
          ]}
        />

      </div>

      {/* Onderste tekst */}
      <div className="text-center mt-5">
        <p style={{ fontSize: 'clamp(0.95rem, 1.2vw, 1.05rem)', fontWeight: 600, color: 'rgba(255,255,255,0.88)', marginBottom: '6px' }}>
          Meer verkeer. Hetzelfde probleem.
        </p>
        <p style={{ fontSize: '12px', lineHeight: 1.6 }}>
          <span style={{ color: '#ffffff' }}>De conversie verandert niet.</span>
          {' '}
          <span style={{ color: '#FF4700' }}>De verloren kost wordt groter.</span>
        </p>
      </div>

    </div>
  )
}
