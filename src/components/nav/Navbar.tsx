'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Button from '@/components/ui/Button'

function FFLogo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <div className="relative w-10 h-10">
        {/* Brass F (behind) */}
        <span
          className="absolute top-1 left-1 font-display text-3xl font-light leading-none select-none"
          style={{ color: '#B8933A', zIndex: 1 }}
        >
          F
        </span>
        {/* Fern F (front) */}
        <span
          className="absolute top-0 left-0 font-display text-3xl font-light leading-none select-none"
          style={{ color: '#3A6647', zIndex: 2 }}
        >
          F
        </span>
      </div>
      <span className="font-display text-xl tracking-wide">
        <span className="text-cream font-light">Fab</span>
        <span className="text-brass italic">Foundry</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '/#how-it-works', label: 'How it Works' },
    { href: '/catalogue', label: 'Catalogue' },
    { href: '/#pricing', label: 'Pricing' },
    { href: '/#faq', label: 'FAQ' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-deep-forest/95 backdrop-blur-md border-b border-fern/20 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <FFLogo />

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-stone hover:text-cream font-ui text-sm tracking-wide transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="text-stone hover:text-cream font-ui text-sm tracking-wide transition-colors px-4 py-2 border border-transparent hover:border-fern/30 rounded"
          >
            Log In
          </Link>
          <Link
            href="/create"
            className="px-4 py-2 text-sm rounded bg-brass text-deep-forest font-ui font-medium hover:bg-brass-light transition-colors"
          >
            Start Creating →
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-cream p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-deep-forest border-t border-fern/20 px-6 py-6 flex flex-col gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-cream font-ui text-base"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4 border-t border-fern/20">
            <Link href="/login" className="text-stone font-ui text-sm text-center">
              Log In
            </Link>
            <Link
              href="/create"
              className="bg-brass text-deep-forest font-ui font-medium text-sm text-center py-3 px-6 rounded"
              onClick={() => setMobileOpen(false)}
            >
              Start Creating →
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
