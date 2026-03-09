'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, Grid3X3, List, X, Heart, Eye, Star, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'

// ─── Product Data ─────────────────────────────────────────────────────────────
interface Product {
  id: string
  name: string
  description: string
  price: number
  material: 'PLA' | 'PETG' | 'Resin'
  category: string
  emoji: string
  rating: number
  reviews: number
  badge?: 'NEW' | 'POPULAR' | 'SALE'
  printTime: string
  weight: string
  delivery: string
}

const PRODUCTS: Product[] = [
  // Home & Decor
  { id: 'h1', name: 'Geometric Vase', description: 'Striking angular vase with triangular facet pattern. Perfect as a centrepiece or shelf display.', price: 28, material: 'PETG', category: 'Home & Decor', emoji: '🏺', rating: 4.8, reviews: 42, badge: 'POPULAR', printTime: '8h', weight: '120g', delivery: '5–7 days' },
  { id: 'h2', name: 'Plant Pot Ribbed', description: 'Clean ribbed texture plant pot. Suitable for small succulents and trailing plants.', price: 16, material: 'PETG', category: 'Home & Decor', emoji: '🌿', rating: 4.6, reviews: 28, printTime: '4h', weight: '80g', delivery: '5–7 days' },
  { id: 'h3', name: 'Wall Mounted Shelf', description: 'Minimalist floating shelf bracket pair. Holds up to 2kg. Installs with two screws.', price: 26, material: 'PETG', category: 'Home & Decor', emoji: '📦', rating: 4.5, reviews: 19, badge: 'NEW', printTime: '6h', weight: '150g', delivery: '5–7 days' },
  { id: 'h4', name: 'Geometric Lamp Shade', description: 'Low-poly geometric lamp shade creates dramatic shadow patterns. Fits standard E27 bulb.', price: 42, material: 'PLA', category: 'Home & Decor', emoji: '💡', rating: 4.9, reviews: 67, badge: 'POPULAR', printTime: '14h', weight: '200g', delivery: '5–7 days' },
  { id: 'h5', name: 'Bookend Arch Pair', description: 'Elegant arch-shaped bookends. Weighted base keeps books upright. Sold as a pair.', price: 34, material: 'PETG', category: 'Home & Decor', emoji: '📚', rating: 4.7, reviews: 33, printTime: '10h', weight: '300g', delivery: '5–7 days' },
  { id: 'h6', name: 'Terrarium Decoration Set', description: 'Set of 5 miniature resin decorations for terrariums. Includes mushrooms, crystals, and a log.', price: 15, material: 'Resin', category: 'Home & Decor', emoji: '🌱', rating: 4.8, reviews: 51, badge: 'SALE', printTime: '3h', weight: '40g', delivery: '5–7 days' },
  // Gifts & Keepsakes
  { id: 'g1', name: 'Custom Keyring', description: 'Personalised keyring with up to 10 characters. Durable PLA with smooth finish.', price: 8, material: 'PLA', category: 'Gifts & Keepsakes', emoji: '🔑', rating: 4.6, reviews: 112, badge: 'POPULAR', printTime: '1h', weight: '15g', delivery: '5–7 days' },
  { id: 'g2', name: 'Cat Figurine', description: 'Adorable sitting cat figurine with smooth resin finish. Great for cat lovers.', price: 24, material: 'Resin', category: 'Gifts & Keepsakes', emoji: '🐱', rating: 4.9, reviews: 88, badge: 'POPULAR', printTime: '5h', weight: '60g', delivery: '5–7 days' },
  { id: 'g3', name: 'Wedding Ring Dish', description: 'Heart-shaped ring dish with floral engraving detail. Perfect wedding or anniversary gift.', price: 22, material: 'Resin', category: 'Gifts & Keepsakes', emoji: '💍', rating: 4.8, reviews: 44, printTime: '3h', weight: '50g', delivery: '5–7 days' },
  { id: 'g4', name: 'Baby Name Sign', description: 'Customisable name sign for nurseries. Up to 8 letters. Flat-back for wall mounting.', price: 28, material: 'PLA', category: 'Gifts & Keepsakes', emoji: '👶', rating: 4.7, reviews: 56, badge: 'NEW', printTime: '6h', weight: '90g', delivery: '5–7 days' },
  { id: 'g5', name: 'Personalised Photo Frame', description: 'Sleek frame for 4×6 photo. Add a custom message or name to the border.', price: 24, material: 'PLA', category: 'Gifts & Keepsakes', emoji: '🖼️', rating: 4.6, reviews: 37, printTime: '5h', weight: '120g', delivery: '5–7 days' },
  { id: 'g6', name: 'Earring Display Stand', description: 'Elegant tree-shaped earring display stand. Holds up to 20 pairs.', price: 20, material: 'Resin', category: 'Gifts & Keepsakes', emoji: '💎', rating: 4.8, reviews: 61, printTime: '4h', weight: '70g', delivery: '5–7 days' },
  // Tech & Gadgets
  { id: 't1', name: 'Phone Stand', description: 'Adjustable angle phone stand with cable routing slot. Works with all phone sizes.', price: 12, material: 'PETG', category: 'Tech & Gadgets', emoji: '📱', rating: 4.7, reviews: 93, badge: 'POPULAR', printTime: '2h', weight: '45g', delivery: '5–7 days' },
  { id: 't2', name: 'Desk Cable Organiser', description: 'Clip-on desk cable organiser. Keeps 6 cables tidy. Adhesive or clamp mount.', price: 14, material: 'PETG', category: 'Tech & Gadgets', emoji: '🔌', rating: 4.5, reviews: 48, printTime: '2h', weight: '35g', delivery: '5–7 days' },
  { id: 't3', name: 'Headphone Stand', description: 'Sleek headphone stand with cable management hook. Non-slip base.', price: 32, material: 'PETG', category: 'Tech & Gadgets', emoji: '🎧', rating: 4.8, reviews: 74, badge: 'POPULAR', printTime: '8h', weight: '180g', delivery: '5–7 days' },
  { id: 't4', name: 'Cable Tidy Box', description: 'Compact cable tidy box with lid. Hide power strips and cable clutter from view.', price: 18, material: 'PLA', category: 'Tech & Gadgets', emoji: '📦', rating: 4.4, reviews: 29, printTime: '5h', weight: '140g', delivery: '5–7 days' },
  { id: 't5', name: 'Router & Modem Stand', description: 'Elevated stand for router/modem with ventilation slots. Improves Wi-Fi signal.', price: 22, material: 'PETG', category: 'Tech & Gadgets', emoji: '📡', rating: 4.6, reviews: 36, badge: 'NEW', printTime: '6h', weight: '160g', delivery: '5–7 days' },
  // Art & Figures
  { id: 'a1', name: 'Dragon Figurine', description: 'Highly detailed dragon figurine with wings. High-resolution resin print with smooth surface.', price: 22, material: 'Resin', category: 'Art & Figures', emoji: '🐉', rating: 4.9, reviews: 102, badge: 'POPULAR', printTime: '10h', weight: '90g', delivery: '5–7 days' },
  { id: 'a2', name: 'Miniature Castle', description: 'Detailed 4-tower medieval castle. Great for D&D campaigns or display.', price: 38, material: 'Resin', category: 'Art & Figures', emoji: '🏰', rating: 4.8, reviews: 59, printTime: '16h', weight: '200g', delivery: '7–10 days' },
  { id: 'a3', name: 'Cat Figurine (Art)', description: 'Abstract stylised cat sculpture with elongated form. Display art piece.', price: 24, material: 'Resin', category: 'Art & Figures', emoji: '🐈', rating: 4.7, reviews: 41, printTime: '6h', weight: '70g', delivery: '5–7 days' },
  { id: 'a4', name: 'Dinosaur Family Set', description: 'Set of 3 dinosaur figurines — T-Rex, Triceratops, and Brachiosaurus. Great for kids.', price: 35, material: 'PLA', category: 'Art & Figures', emoji: '🦕', rating: 4.8, reviews: 78, badge: 'POPULAR', printTime: '12h', weight: '180g', delivery: '5–7 days' },
  // Business & Signage
  { id: 'b1', name: 'Name Desk Plaque', description: 'Professional desk name plaque. Up to 20 characters. Multiple font styles.', price: 18, material: 'PLA', category: 'Business & Signage', emoji: '🏷️', rating: 4.6, reviews: 55, printTime: '3h', weight: '80g', delivery: '5–7 days' },
  { id: 'b2', name: 'Business Card Holder', description: 'Sleek angled business card holder. Holds up to 30 cards.', price: 20, material: 'PLA', category: 'Business & Signage', emoji: '💼', rating: 4.5, reviews: 34, printTime: '3h', weight: '70g', delivery: '5–7 days' },
  { id: 'b3', name: 'Shop Sign Custom', description: 'Custom shop/café sign with your business name. Up to 30 characters. Wall mount included.', price: 45, material: 'PLA', category: 'Business & Signage', emoji: '🪧', rating: 4.7, reviews: 22, badge: 'NEW', printTime: '10h', weight: '250g', delivery: '7–10 days' },
  { id: 'b4', name: 'Logo Plaque Business', description: 'Raised 3D logo plaque for reception desks or storefronts. Send us your logo file.', price: 55, material: 'PLA', category: 'Business & Signage', emoji: '⭐', rating: 4.8, reviews: 17, printTime: '12h', weight: '300g', delivery: '7–10 days' },
]

const CATEGORIES = ['All', 'Home & Decor', 'Gifts & Keepsakes', 'Tech & Gadgets', 'Art & Figures', 'Business & Signage']
const MATERIALS = ['PLA', 'PETG', 'Resin']
const SORT_OPTIONS = ['Popular', 'Newest', 'Price Low→High', 'Price High→Low', 'Rating']

const BADGE_COLOURS = {
  NEW: 'bg-fern text-cream',
  POPULAR: 'bg-brass text-deep-forest',
  SALE: 'bg-red-700 text-cream',
}

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[1,2,3,4,5].map((s) => (
          <Star key={s} size={12} className={s <= Math.round(rating) ? 'text-brass fill-brass' : 'text-stone'} />
        ))}
      </div>
      <span className="font-mono-dm text-xs text-stone">{rating} ({reviews})</span>
    </div>
  )
}

function ProductCard({ product, onView }: { product: Product; onView: (p: Product) => void }) {
  const [wishlisted, setWishlisted] = useState(false)
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="bg-forest border border-fern/20 rounded-lg overflow-hidden card-hover group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image area */}
      <div className="relative h-44 flex items-center justify-center" style={{ background: 'rgba(15,26,18,0.5)' }}>
        <span className="text-6xl">{product.emoji}</span>
        {product.badge && (
          <span className={`absolute top-3 left-3 font-mono-dm text-xs px-2 py-0.5 rounded ${BADGE_COLOURS[product.badge]}`}>
            {product.badge}
          </span>
        )}
        {/* Hover actions */}
        <div className={`absolute top-3 right-3 flex gap-2 transition-opacity duration-200 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={() => setWishlisted(!wishlisted)}
            className="w-8 h-8 rounded-full bg-deep-forest/80 flex items-center justify-center text-stone hover:text-brass transition-colors"
          >
            <Heart size={14} className={wishlisted ? 'fill-brass text-brass' : ''} />
          </button>
          <button
            onClick={() => onView(product)}
            className="w-8 h-8 rounded-full bg-deep-forest/80 flex items-center justify-center text-stone hover:text-brass transition-colors"
          >
            <Eye size={14} />
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <p className="font-mono-dm text-xs text-stone/60 mb-1">{product.category}</p>
        <h3 className="font-display text-lg text-cream mb-1 leading-tight">{product.name}</h3>
        <p className="font-ui text-xs text-stone leading-relaxed mb-3 line-clamp-2">{product.description}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div className="flex items-center justify-between mt-3">
          <span className="font-display text-xl text-brass">£{product.price}</span>
          <span className="font-mono-dm text-xs text-stone border border-fern/30 px-2 py-0.5 rounded">
            {product.material}
          </span>
        </div>
        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-brass text-deep-forest font-ui font-medium text-xs py-2.5 rounded hover:bg-brass-light transition-colors">
            Add to Cart
          </button>
          <button
            onClick={() => onView(product)}
            className="flex-1 border border-fern/40 text-cream font-ui text-xs py-2.5 rounded hover:border-brass hover:text-brass transition-colors"
          >
            View
          </button>
        </div>
      </div>
    </div>
  )
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [selectedMaterial, setSelectedMaterial] = useState(product.material)
  const [selectedSize, setSelectedSize] = useState('Medium')

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left: image */}
      <div className="rounded-lg flex items-center justify-center h-64 md:h-full" style={{ background: 'rgba(15,26,18,0.5)', minHeight: '280px' }}>
        <span className="text-8xl">{product.emoji}</span>
      </div>
      {/* Right: details */}
      <div>
        <p className="font-mono-dm text-xs text-stone mb-2">{product.category}</p>
        <h2 className="font-display text-3xl text-cream mb-2">{product.name}</h2>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <p className="font-ui text-sm text-stone leading-relaxed mt-4 mb-6">{product.description}</p>

        {/* Material selector */}
        <div className="mb-5">
          <p className="font-mono-dm text-xs text-stone mb-2">Material</p>
          <div className="flex gap-2">
            {['PLA', 'PETG', 'Resin'].map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMaterial(m as any)}
                className={`px-4 py-2 rounded font-ui text-sm transition-all ${
                  selectedMaterial === m
                    ? 'bg-brass text-deep-forest'
                    : 'border border-fern/40 text-stone hover:border-brass hover:text-brass'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Size selector */}
        <div className="mb-6">
          <p className="font-mono-dm text-xs text-stone mb-2">Size</p>
          <div className="flex gap-2">
            {[
              { s: 'Small', dims: '5×5×5cm' },
              { s: 'Medium', dims: '10×10×10cm' },
              { s: 'Large', dims: '15×15×15cm' },
            ].map(({ s, dims }) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`flex-1 py-2 rounded text-center transition-all ${
                  selectedSize === s
                    ? 'bg-brass text-deep-forest'
                    : 'border border-fern/40 text-stone hover:border-brass hover:text-brass'
                }`}
              >
                <div className="font-ui text-sm">{s}</div>
                <div className="font-mono-dm text-xs opacity-70">{dims}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <span className="font-display text-3xl text-brass">£{product.price}</span>
          <div className="flex gap-2">
            <button className="bg-brass text-deep-forest font-ui font-medium text-sm px-6 py-3 rounded hover:bg-brass-light transition-colors">
              Add to Cart →
            </button>
            <button className="border border-fern/40 text-stone hover:text-brass hover:border-brass px-3 py-3 rounded transition-colors">
              <Heart size={18} />
            </button>
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3 pt-5 border-t border-fern/20">
          {[
            { label: 'Print Time', val: product.printTime },
            { label: 'Weight', val: product.weight },
            { label: 'Delivery', val: product.delivery },
            { label: 'Material', val: selectedMaterial },
          ].map(({ label, val }) => (
            <div key={label}>
              <p className="font-mono-dm text-xs text-stone/60">{label}</p>
              <p className="font-ui text-sm text-cream mt-0.5">{val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function CataloguePage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [materials, setMaterials] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 100])
  const [sort, setSort] = useState('Popular')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [page, setPage] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const PER_PAGE = 12

  const filtered = useMemo(() => {
    let result = [...PRODUCTS]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      )
    }
    if (category !== 'All') result = result.filter((p) => p.category === category)
    if (materials.length > 0) result = result.filter((p) => materials.includes(p.material))
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

    if (sort === 'Price Low→High') result.sort((a, b) => a.price - b.price)
    else if (sort === 'Price High→Low') result.sort((a, b) => b.price - a.price)
    else if (sort === 'Rating') result.sort((a, b) => b.rating - a.rating)
    else if (sort === 'Popular') result.sort((a, b) => b.reviews - a.reviews)

    return result
  }, [search, category, materials, priceRange, sort])

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)

  const toggleMaterial = (m: string) => {
    setMaterials((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]))
    setPage(1)
  }

  const clearFilters = () => {
    setCategory('All')
    setMaterials([])
    setPriceRange([0, 100])
    setSort('Popular')
    setSearch('')
    setPage(1)
  }

  return (
    <>
      {/* Page header */}
      <div className="pt-28 pb-12 px-6 border-b border-fern/20" style={{ background: 'var(--forest)' }}>
        <div className="max-w-7xl mx-auto">
          <FadeUp>
            <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Browse the collection</p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-5xl md:text-6xl text-cream">Browse the Catalogue</h1>
                <p className="font-ui text-stone text-base mt-3 max-w-xl">
                  Don't want to design from scratch? Choose from our curated collection of ready-made designs.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono-dm text-sm text-stone">{filtered.length} items</span>
                <Link
                  href="/create"
                  className="bg-brass text-deep-forest font-ui font-medium text-sm px-5 py-3 rounded hover:bg-brass-light transition-colors whitespace-nowrap"
                >
                  ✦ Create Something Custom →
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Search + toolbar */}
      <div className="sticky top-16 z-30 border-b border-fern/20 bg-deep-forest/95 backdrop-blur-md py-3 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
            <input
              type="text"
              placeholder="Search designs…"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              className="w-full pl-9 pr-4 py-2.5 rounded text-sm"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2.5 rounded text-sm cursor-pointer"
          >
            {SORT_OPTIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <div className="flex gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded ${viewMode === 'grid' ? 'text-brass bg-brass/10' : 'text-stone hover:text-cream'}`}
            ><Grid3X3 size={16} /></button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 rounded ${viewMode === 'list' ? 'text-brass bg-brass/10' : 'text-stone hover:text-cream'}`}
            ><List size={16} /></button>
          </div>
          {/* Active filter tags */}
          {materials.map((m) => (
            <span key={m} className="flex items-center gap-1.5 bg-brass/20 border border-brass/40 text-brass font-mono-dm text-xs px-3 py-1.5 rounded-full">
              {m}
              <button onClick={() => toggleMaterial(m)}><X size={12} /></button>
            </span>
          ))}
          {category !== 'All' && (
            <span className="flex items-center gap-1.5 bg-brass/20 border border-brass/40 text-brass font-mono-dm text-xs px-3 py-1.5 rounded-full">
              {category}
              <button onClick={() => setCategory('All')}><X size={12} /></button>
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-32 space-y-8">
            {/* Category */}
            <div>
              <h4 className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-3">Category</h4>
              <ul className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => { setCategory(cat); setPage(1) }}
                      className={`w-full text-left font-ui text-sm px-3 py-2 rounded transition-colors ${
                        category === cat ? 'text-brass bg-brass/10' : 'text-stone hover:text-cream'
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Material */}
            <div>
              <h4 className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-3">Material</h4>
              <div className="space-y-2">
                {MATERIALS.map((m) => (
                  <label key={m} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={materials.includes(m)}
                      onChange={() => toggleMaterial(m)}
                      className="w-4 h-4 accent-amber-600 cursor-pointer"
                    />
                    <span className="font-ui text-sm text-stone group-hover:text-cream transition-colors">{m}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div>
              <h4 className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-3">
                Price: £{priceRange[0]} – £{priceRange[1]}
              </h4>
              <input
                type="range"
                min={0}
                max={100}
                value={priceRange[1]}
                onChange={(e) => { setPriceRange([priceRange[0], +e.target.value]); setPage(1) }}
                className="w-full"
              />
            </div>

            <button
              onClick={clearFilters}
              className="w-full border border-fern/30 text-stone font-ui text-sm py-2 rounded hover:border-brass hover:text-brass transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {paginated.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-display text-3xl text-stone mb-2">No results found</p>
              <p className="font-ui text-sm text-stone/60">Try adjusting your filters or search term.</p>
              <button onClick={clearFilters} className="mt-4 text-brass font-ui text-sm hover:underline">
                Clear all filters
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5' : 'flex flex-col gap-4'}>
              {paginated.map((product, i) => (
                <FadeUp key={product.id} delay={i * 40}>
                  <ProductCard product={product} onView={setSelectedProduct} />
                </FadeUp>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="p-2 rounded border border-fern/30 text-stone hover:border-brass hover:text-brass disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded font-mono-dm text-sm transition-all ${
                    p === page
                      ? 'bg-brass text-deep-forest'
                      : 'border border-fern/30 text-stone hover:border-brass hover:text-brass'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="p-2 rounded border border-fern/30 text-stone hover:border-brass hover:text-brass disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Modal */}
      <Modal open={!!selectedProduct} onClose={() => setSelectedProduct(null)} wide>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </Modal>
    </>
  )
}
