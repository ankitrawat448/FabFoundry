'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import FadeUp from '@/components/ui/FadeUp'
import {
  Star, ChevronDown, ChevronUp, Sparkles, Camera, Upload,
  Package, Truck, CheckCircle, Zap
} from 'lucide-react'

// ─── Hero Prompt Input ────────────────────────────────────────────────────────
const EXAMPLE_PROMPTS = [
  'Custom phone stand',
  'Name plaque for a desk',
  'Miniature castle',
  'Cat figurine',
]

function HeroPromptInput() {
  const [prompt, setPrompt] = useState('')
  const router = useRouter()

  const handleGenerate = () => {
    if (!prompt.trim()) return
    router.push(`/create?mode=describe&prompt=${encodeURIComponent(prompt)}`)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your object… e.g. a small dragon holding a USB stick"
          rows={3}
          className="w-full px-5 py-4 pr-36 rounded-lg resize-none text-cream text-base leading-relaxed"
          style={{
            background: 'rgba(26,43,31,0.7)',
            border: '1px solid rgba(58,102,71,0.5)',
            backdropFilter: 'blur(8px)',
          }}
          onFocus={(e) => (e.target.style.borderColor = '#B8933A')}
          onBlur={(e) => (e.target.style.borderColor = 'rgba(58,102,71,0.5)')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleGenerate()
            }
          }}
        />
        <button
          onClick={handleGenerate}
          className="absolute right-3 bottom-3 px-5 py-2.5 bg-brass text-deep-forest font-ui font-medium text-sm rounded transition-colors hover:bg-brass-light"
        >
          ✦ Generate
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mt-3 justify-center">
        {EXAMPLE_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => setPrompt(p)}
            className="px-3 py-1.5 rounded-full border border-fern/40 text-stone hover:border-brass hover:text-brass font-mono-dm text-xs transition-all"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
const FAQ_ITEMS = [
  {
    q: 'What if I don\'t like the generated model?',
    a: 'No problem! You can regenerate the model up to 3 times with a refined prompt at no extra cost. You can also edit your prompt before regenerating. Payment is only taken after you approve the model.',
  },
  {
    q: 'What materials are available?',
    a: 'We currently offer PLA (great for decorative items), PETG (stronger, more durable), and Resin (high detail, smooth finish ideal for figurines). Material availability may vary by size.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Free tier orders: 7–10 business days. Pro subscribers: 3–5 business days. We\'re UK-based and ship across Europe. Express options available at checkout.',
  },
  {
    q: 'Is my payment secure?',
    a: 'Yes. All payments are processed by Stripe, which is PCI DSS Level 1 certified. We never store your card details. You\'ll see FabFoundry on your bank statement.',
  },
  {
    q: 'Can I upload my own 3D file?',
    a: 'Absolutely! Use the "Upload Your Model" mode on the Create page. We accept .STL, .OBJ, and .GLB files. Maximum file size is 50MB. You can also customise material, colour, and size.',
  },
]

function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="divide-y divide-fern/20">
      {FAQ_ITEMS.map((item, i) => (
        <div key={i} className="py-5">
          <button
            className="flex items-center justify-between w-full text-left group"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-display text-xl text-cream group-hover:text-brass-light transition-colors pr-4">
              {item.q}
            </span>
            <span className="text-brass shrink-0">
              {open === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </span>
          </button>
          <div
            className={`accordion-content ${open === i ? 'open' : ''}`}
          >
            <p className="pt-4 text-stone font-ui text-sm leading-relaxed max-w-2xl">
              {item.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Gallery Items ─────────────────────────────────────────────────────────────
const GALLERY = [
  { emoji: '🐉', prompt: 'A detailed dragon curled around a crystal ball', label: 'Dragon Figurine' },
  { emoji: '🏰', prompt: 'Miniature medieval castle with four towers', label: 'Miniature Castle' },
  { emoji: '🌿', prompt: 'Geometric planter pot with hexagonal pattern', label: 'Geometric Planter' },
  { emoji: '🔮', prompt: 'Mystical lamp shade with star cutouts', label: 'Star Lamp Shade' },
  { emoji: '🐱', prompt: 'Cute sitting cat with oversized head', label: 'Cat Figurine' },
  { emoji: '📱', prompt: 'Adjustable phone stand with cable routing slot', label: 'Phone Stand' },
  { emoji: '🏺', prompt: 'Tall geometric vase with triangular facets', label: 'Geometric Vase' },
  { emoji: '🦕', prompt: 'Family of three dinosaur figurines', label: 'Dinosaur Family' },
  { emoji: '💍', prompt: 'Wedding ring dish with floral engravings', label: 'Ring Dish' },
]

function GalleryGrid() {
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <div className="columns-2 md:columns-3 gap-4 space-y-4">
      {GALLERY.map((item, i) => (
        <div
          key={i}
          className="break-inside-avoid relative overflow-hidden rounded-lg cursor-pointer"
          style={{ background: 'rgba(26,43,31,0.6)', border: '1px solid rgba(58,102,71,0.3)' }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          <div
            className="flex items-center justify-center transition-transform duration-300"
            style={{ height: i % 3 === 0 ? '180px' : i % 3 === 1 ? '220px' : '160px', fontSize: '72px' }}
          >
            {item.emoji}
          </div>
          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex flex-col justify-end p-4 transition-opacity duration-300"
            style={{
              background: 'linear-gradient(to top, rgba(15,26,18,0.95) 0%, transparent 60%)',
              opacity: hovered === i ? 1 : 0,
            }}
          >
            <p className="font-mono-dm text-xs text-brass leading-relaxed">"{item.prompt}"</p>
            <p className="font-ui text-xs text-stone mt-1">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Pricing Cards ────────────────────────────────────────────────────────────
const PLANS = [
  {
    name: 'Free',
    price: '£0',
    period: '/mo',
    features: ['5 designs per month', 'PLA material only', '7–10 day delivery', 'Community support'],
    cta: 'Get Started',
    href: '/signup',
    featured: false,
  },
  {
    name: 'Pro',
    price: '£9.99',
    period: '/mo',
    features: [
      'Unlimited designs',
      'All materials (PLA, PETG, Resin)',
      '3–5 day delivery',
      'Priority support',
      'Save & reorder models',
    ],
    cta: 'Start Free Trial',
    href: '/signup?plan=pro',
    featured: true,
  },
  {
    name: 'Business',
    price: 'Custom',
    period: '',
    features: [
      'Everything in Pro',
      'API access',
      'White-label options',
      'Bulk pricing',
      'Dedicated account manager',
    ],
    cta: 'Get a Quote',
    href: '/contact',
    featured: false,
  },
]

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
        style={{ background: 'var(--deep-forest)' }}
      >
        {/* Radial green glow */}
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        {/* Layer lines */}
        <div className="absolute inset-0 layer-lines pointer-events-none opacity-60" />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <p className="font-mono-dm text-sm text-brass tracking-widest uppercase mb-6">
              ✦ AI-Powered 3D Print Marketplace
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-cream leading-tight mb-6">
              Describe anything.<br />
              <em className="text-brass-light">We'll fabricate it.</em>
            </h1>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <p className="font-ui text-stone text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Type what you want in plain English. Our AI generates a 3D model, you approve it,
              and we print and ship it to your door. No CAD skills. No minimum order.
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <HeroPromptInput />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <ChevronDown size={24} className="text-stone" />
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ── */}
      <section className="bg-forest border-y border-fern/20 py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {[
            '1,200+ models created',
            '48hr avg delivery',
            '★ 4.9/5 from 200+ orders',
            'UK-based',
            'Ships across Europe',
          ].map((item) => (
            <span key={item} className="font-mono-dm text-xs text-stone tracking-wide">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Simple process</p>
              <h2 className="font-display text-5xl text-cream">How It Works</h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                icon: <Sparkles size={28} className="text-brass" />,
                title: 'Describe It',
                desc: 'Type what you want in plain English. Be as specific or vague as you like — our AI understands context.',
              },
              {
                num: '02',
                icon: <Zap size={28} className="text-brass" />,
                title: 'We Fabricate It',
                desc: 'Our AI generates a detailed 3D model. You preview and approve it before we send it to our print farm.',
              },
              {
                num: '03',
                icon: <Truck size={28} className="text-brass" />,
                title: 'Delivered',
                desc: 'Your custom item is printed, quality checked, and shipped to your door across the UK and Europe.',
              },
            ].map((step, i) => (
              <FadeUp key={i} delay={i * 150}>
                <div className="bg-forest border border-fern/20 rounded-lg p-8 h-full brass-border-animate">
                  <span className="font-mono-dm text-5xl text-brass/30 font-bold block mb-4">
                    {step.num}
                  </span>
                  <div className="mb-4">{step.icon}</div>
                  <h3 className="font-display text-2xl text-cream mb-3">{step.title}</h3>
                  <p className="font-ui text-stone text-sm leading-relaxed">{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── THREE CREATION MODES ── */}
      <section className="py-24 px-6 bg-forest layer-lines">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Three ways to create</p>
              <h2 className="font-display text-5xl text-cream">Start Your Creation</h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '✨',
                title: 'Describe It',
                desc: 'Type a prompt in plain English. Our AI turns your words into a printable 3D model.',
                mode: 'describe',
                cta: 'Start with Text →',
              },
              {
                icon: '📷',
                title: 'Image to 3D',
                desc: 'Upload a photo, sketch, or logo and we\'ll generate a 3D model based on it.',
                mode: 'image',
                cta: 'Upload an Image →',
              },
              {
                icon: '📁',
                title: 'Upload Your Model',
                desc: 'Have your own .STL, .OBJ, or .GLB file? Upload it directly and customise your print.',
                mode: 'upload',
                cta: 'Upload a File →',
              },
            ].map((card, i) => (
              <FadeUp key={i} delay={i * 120}>
                <Link
                  href={`/create?mode=${card.mode}`}
                  className="block bg-deep-forest border border-fern/20 rounded-lg p-8 group card-hover brass-border-animate h-full"
                >
                  <div className="text-5xl mb-5">{card.icon}</div>
                  <h3 className="font-display text-2xl text-cream mb-3 group-hover:text-brass-light transition-colors">
                    {card.title}
                  </h3>
                  <p className="font-ui text-stone text-sm leading-relaxed mb-6">{card.desc}</p>
                  <span className="font-ui text-sm text-brass group-hover:text-brass-light transition-colors">
                    {card.cta}
                  </span>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Community creations</p>
              <h2 className="font-display text-5xl text-cream">From the Foundry</h2>
              <p className="font-ui text-stone text-base mt-4 max-w-xl mx-auto">
                Hover any print to see the original prompt that generated it.
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={200}>
            <GalleryGrid />
          </FadeUp>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-24 px-6 bg-forest layer-lines">
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Simple, transparent</p>
              <h2 className="font-display text-5xl text-cream">Pricing</h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {PLANS.map((plan, i) => (
              <FadeUp key={i} delay={i * 120}>
                <div
                  className={`rounded-lg p-8 h-full flex flex-col relative ${
                    plan.featured
                      ? 'bg-deep-forest border-t-2 border-t-brass border border-brass/30 brass-glow'
                      : 'bg-deep-forest border border-fern/20'
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="bg-brass text-deep-forest font-mono-dm text-xs px-4 py-1 rounded-full">
                        MOST POPULAR
                      </span>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="font-display text-2xl text-cream mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-4xl text-brass">{plan.price}</span>
                      {plan.period && (
                        <span className="text-stone font-ui text-sm">{plan.period}</span>
                      )}
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 font-ui text-sm text-stone">
                        <CheckCircle size={16} className="text-fern mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.href}
                    className={`w-full py-3 rounded text-center font-ui font-medium text-sm transition-colors ${
                      plan.featured
                        ? 'bg-brass text-deep-forest hover:bg-brass-light'
                        : 'border border-fern/40 text-cream hover:border-brass hover:text-brass'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Questions & answers</p>
              <h2 className="font-display text-5xl text-cream">FAQ</h2>
            </div>
          </FadeUp>
          <FadeUp delay={150}>
            <FAQAccordion />
          </FadeUp>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6 bg-forest layer-lines">
        <div className="max-w-4xl mx-auto text-center">
          <FadeUp>
            <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-4">Ready to create?</p>
            <h2 className="font-display text-5xl md:text-6xl text-cream mb-6">
              Your first print<br /><em className="text-brass">starts here.</em>
            </h2>
            <p className="font-ui text-stone text-base mb-4">
              No account needed to generate your first model.
            </p>
            <p className="font-mono-dm text-sm text-brass mb-10">
              ✦ First 20 orders — 40% off with code{' '}
              <span className="bg-brass/20 border border-brass/40 px-2 py-0.5 rounded">FIRST20</span>
            </p>
            <div className="max-w-2xl mx-auto">
              <HeroPromptInput />
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
