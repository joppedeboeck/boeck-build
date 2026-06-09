export default function Footer() {
  return (
    <footer className="border-t border-border-subtle py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid sm:grid-cols-[1fr,auto] gap-8 items-center">
          {/* Brand */}
          <div>
            <div className="mb-3">
              <img
                src="/logo.svg"
                alt="Boeck & Build"
                style={{ width: '180px', height: 'auto' }}
              />
            </div>
            <p className="text-[12px] text-text-muted leading-relaxed" style={{ whiteSpace: 'nowrap' }}>
              Stop met tijd verliezen aan offertes die nergens naartoe gaan.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-6">
            {[
              { label: 'Hoe het werkt', href: '#hoe-het-werkt' },
              { label: 'Pakketten', href: '#pakketten' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Over ons', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] text-text-muted hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row justify-between gap-3">
          <p className="text-[12px] text-text-faint">
            © {new Date().getFullYear()} Boeck & Build. Alle rechten voorbehouden.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-[12px] text-text-faint hover:text-text-muted transition-colors">
              Privacybeleid
            </a>
            <a href="#" className="text-[12px] text-text-faint hover:text-text-muted transition-colors">
              Algemene voorwaarden
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
