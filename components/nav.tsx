'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

const links = [
  { label: 'Hoe het werkt', href: '/#hoe-het-werkt' },
  { label: 'Pakketten',     href: '/#pakketten' },
  { label: 'FAQ',           href: '/#faq' },
  { label: 'Over ons',      href: '/about' },
  { label: 'Contact',       href: '/contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[880px]">

      {/* ── Main floating pill ───────────────────── */}
      <div
        className="flex items-center justify-between gap-2 px-4 py-2"
        style={{
          background:           'rgba(10, 10, 10, 0.82)',
          backdropFilter:       'blur(28px) saturate(180%)',
          WebkitBackdropFilter: 'blur(28px) saturate(180%)',
          border:               '1px solid rgba(255,255,255,0.07)',
          borderRadius:         '18px',
          boxShadow:
            '0 2px 4px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)',
        }}
      >

        {/* Logo — full white version (orange mark + white wordmark) */}
        <a href="/" className="flex items-center flex-shrink-0 py-0.5" aria-label="Boeck & Build — home">
          <Image
            src="/logo.svg"
            alt="Boeck & Build"
            width={130}
            height={29}
            priority
            style={{ height: '29px', width: 'auto' }}
          />
        </a>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 text-[13px] font-medium text-white/45 hover:text-white/88 transition-colors duration-150 rounded-xl hover:bg-white/[0.05]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href="/contact"
          className="hidden lg:inline-flex items-center flex-shrink-0 px-4 py-2 text-[13px] font-semibold text-white rounded-[12px] transition-all duration-150 hover:-translate-y-px active:translate-y-0"
          style={{
            background: '#FF4700',
            boxShadow:  '0 2px 12px rgba(255,71,0,0.38)',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.boxShadow =
              '0 4px 22px rgba(255,71,0,0.58)'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.boxShadow =
              '0 2px 12px rgba(255,71,0,0.38)'
          }}
        >
          Plan een gesprek
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 -mr-1 text-white/45 hover:text-white/80 transition-colors rounded-xl hover:bg-white/[0.06]"
          aria-label={open ? 'Sluit menu' : 'Open menu'}
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* ── Mobile dropdown ─────────────────────── */}
      {open && (
        <div
          className="mt-2 overflow-hidden"
          style={{
            background:           'rgba(12, 12, 12, 0.96)',
            backdropFilter:       'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            border:               '1px solid rgba(255,255,255,0.07)',
            borderRadius:         '18px',
            boxShadow:            '0 16px 48px rgba(0,0,0,0.7)',
          }}
        >
          <div className="p-3 space-y-0.5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-[14px] font-medium text-white/55 hover:text-white/90 transition-colors rounded-[12px] hover:bg-white/[0.05]"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-2 pb-1">
              <a
                href="/contact"
                className="block text-center px-4 py-3 text-[14px] font-semibold text-white rounded-[12px]"
                style={{ background: '#FF4700' }}
              >
                Plan een gesprek
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
