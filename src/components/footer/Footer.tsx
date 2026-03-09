import Link from 'next/link'

function FFLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-10 h-10">
        <span className="absolute top-1 left-1 font-display text-3xl font-light leading-none" style={{ color: '#B8933A' }}>F</span>
        <span className="absolute top-0 left-0 font-display text-3xl font-light leading-none" style={{ color: '#3A6647' }}>F</span>
      </div>
      <span className="font-display text-xl">
        <span className="text-cream font-light">Fab</span>
        <span className="text-brass italic">Foundry</span>
      </span>
    </div>
  )
}

const footerLinks = {
  Product: [
    { label: 'How it Works', href: '/#how-it-works' },
    { label: 'Gallery', href: '/#gallery' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Create', href: '/create' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'Affiliate', href: '/affiliate' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-deep-forest border-t border-fern/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <FFLogo />
            <p className="mt-4 text-stone font-ui text-sm leading-relaxed max-w-xs">
              Describe it. We fabricate it. AI-powered custom 3D printing shipped across Europe.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { label: 'TikTok', href: '#', icon: 'T' },
                { label: 'Instagram', href: '#', icon: 'I' },
                { label: 'Reddit', href: '#', icon: 'R' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-8 h-8 rounded border border-fern/30 flex items-center justify-center text-stone hover:text-brass hover:border-brass transition-colors font-mono-dm text-xs"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-4">{section}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-stone hover:text-cream font-ui text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-fern/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone font-ui text-xs">
            © {new Date().getFullYear()} FabFoundry Ltd. All rights reserved.
          </p>
          <p className="text-stone font-mono-dm text-xs">
            UK-based · ICO Registered · Ships across Europe
          </p>
        </div>
      </div>
    </footer>
  )
}
