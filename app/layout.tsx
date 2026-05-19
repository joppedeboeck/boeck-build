import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Boeck & Build — Kwalificatiesystemen voor Bouwbedrijven',
  description: 'Stop met offertes maken voor mensen die nooit gingen kopen. Boeck & Build installeert een kwalificatiesysteem op maat voor uw bouwbedrijf.',
  keywords: 'bouwbedrijf, kwalificatiesysteem, leadkwalificatie, offertes, plaatsbezoeken',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-surface-0 text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}
