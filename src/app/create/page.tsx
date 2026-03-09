'use client'

import { useState, useCallback, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Upload, Image as ImageIcon, FileText, RotateCcw, Check, ChevronRight, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import FadeUp from '@/components/ui/FadeUp'
import dynamic from 'next/dynamic'

const ModelViewer = dynamic(() => import('@/components/create/ModelViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 rounded-lg bg-deep-forest flex items-center justify-center">
      <div className="text-stone font-ui text-sm">Loading 3D viewer…</div>
    </div>
  ),
})

type Mode = 'describe' | 'image' | 'upload'

const STEPS = [
  'Mode',
  'Input',
  'Preview',
  'Customise',
  'Pricing',
  'Checkout',
]

const MATERIALS = [
  {
    id: 'PLA',
    label: 'PLA',
    desc: 'Best for decorative items. Eco-friendly, wide colour range. Good detail resolution.',
    upcharge: 0,
  },
  {
    id: 'PETG',
    label: 'PETG',
    desc: 'Stronger and more flexible than PLA. Great for functional parts and outdoor use.',
    upcharge: 3,
  },
  {
    id: 'Resin',
    label: 'Resin',
    desc: 'Ultra-high detail, smooth surface. Ideal for figurines and jewellery. Premium finish.',
    upcharge: 8,
  },
]

const COLOURS: Record<string, { name: string; hex: string }[]> = {
  PLA: [
    { name: 'Cream White', hex: '#F5F0E8' },
    { name: 'Midnight Black', hex: '#1a1a1a' },
    { name: 'Forest Green', hex: '#3A6647' },
    { name: 'Slate Blue', hex: '#4a6fa5' },
    { name: 'Warm Red', hex: '#c0392b' },
    { name: 'Brass Gold', hex: '#B8933A' },
    { name: 'Ash Grey', hex: '#888' },
    { name: 'Terracotta', hex: '#c0704a' },
  ],
  PETG: [
    { name: 'Transparent', hex: 'rgba(200,230,255,0.3)' },
    { name: 'Black', hex: '#111' },
    { name: 'Grey', hex: '#666' },
    { name: 'White', hex: '#eee' },
    { name: 'Blue', hex: '#2980b9' },
    { name: 'Green', hex: '#27ae60' },
    { name: 'Red', hex: '#e74c3c' },
    { name: 'Orange', hex: '#e67e22' },
  ],
  Resin: [
    { name: 'Natural', hex: '#e8dcc8' },
    { name: 'Black', hex: '#111' },
    { name: 'White', hex: '#f0f0f0' },
    { name: 'Grey', hex: '#888' },
    { name: 'Bone', hex: '#d4c5aa' },
    { name: 'Amber', hex: '#c8933a' },
    { name: 'Smoke', hex: 'rgba(100,120,130,0.7)' },
    { name: 'Obsidian', hex: '#1a1f2a' },
  ],
}

const SIZES = [
  { id: 'Small', label: 'Small', dims: '5×5×5 cm', weight: '~40g', multiplier: 0.75 },
  { id: 'Medium', label: 'Medium', dims: '10×10×10 cm', weight: '~120g', multiplier: 1.0 },
  { id: 'Large', label: 'Large', dims: '15×15×15 cm', weight: '~280g', multiplier: 1.75 },
]

// ─── Step indicator ───────────────────────────────────────────────────────────
function StepIndicator({ current }: { current: number }) {
  return (
    <div className="sticky top-16 z-30 bg-deep-forest/95 backdrop-blur-md border-b border-fern/20 py-4 px-6">
      <div className="max-w-4xl mx-auto flex items-center justify-center gap-0">
        {STEPS.map((step, i) => {
          const num = i + 1
          const isActive = num === current
          const isDone = num < current
          return (
            <div key={step} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-mono-dm transition-all ${
                    isActive
                      ? 'border-brass text-brass bg-brass/10 brass-pulse'
                      : isDone
                      ? 'border-fern text-cream bg-fern'
                      : 'border-fern/30 text-stone'
                  }`}
                >
                  {isDone ? <Check size={12} /> : num}
                </div>
                <span className={`font-mono-dm text-xs hidden md:block ${isActive ? 'text-brass' : 'text-stone'}`}>
                  {step}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-8 md:w-16 h-px mx-1 md:mx-2 ${i < current - 1 ? 'bg-fern' : 'bg-fern/20'}`} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Step 1: Mode Select ──────────────────────────────────────────────────────
function ModeSelect({ onSelect }: { onSelect: (m: Mode) => void }) {
  return (
    <FadeUp>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Step 1</p>
          <h2 className="font-display text-4xl text-cream">How would you like to start?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              mode: 'describe' as Mode,
              icon: '✨',
              label: 'Describe It',
              desc: 'Type a prompt in plain English. Our AI generates a 3D model from your description.',
              cta: 'Write a prompt →',
            },
            {
              mode: 'image' as Mode,
              icon: '📷',
              label: 'Image to 3D',
              desc: 'Upload a photo, sketch, or logo and we\'ll generate a 3D model from it.',
              cta: 'Upload an image →',
            },
            {
              mode: 'upload' as Mode,
              icon: '📁',
              label: 'Upload Your Model',
              desc: 'Already have a 3D file? Upload .STL, .OBJ, or .GLB and go straight to customisation.',
              cta: 'Upload a file →',
            },
          ].map((card) => (
            <button
              key={card.mode}
              onClick={() => onSelect(card.mode)}
              className="bg-forest border border-fern/20 rounded-lg p-8 text-left group card-hover brass-border-animate hover:border-brass/40 transition-all"
            >
              <div className="text-5xl mb-5">{card.icon}</div>
              <h3 className="font-display text-2xl text-cream mb-3 group-hover:text-brass-light transition-colors">
                {card.label}
              </h3>
              <p className="font-ui text-stone text-sm leading-relaxed mb-6">{card.desc}</p>
              <span className="font-ui text-sm text-brass group-hover:text-brass-light transition-colors">
                {card.cta}
              </span>
            </button>
          ))}
        </div>
      </div>
    </FadeUp>
  )
}

// ─── Step 2: Input ────────────────────────────────────────────────────────────
function DescribeInput({
  onGenerate,
  initialPrompt,
}: {
  onGenerate: (prompt: string) => void
  initialPrompt: string
}) {
  const [prompt, setPrompt] = useState(initialPrompt)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    await onGenerate(prompt)
    setLoading(false)
  }

  return (
    <FadeUp>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Step 2</p>
          <h2 className="font-display text-4xl text-cream">Describe your object</h2>
          <p className="font-ui text-stone text-sm mt-2">
            Be as detailed as you like. Include size, style, and any specific features.
          </p>
        </div>
        <div className="bg-forest border border-fern/20 rounded-lg p-6">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A small medieval knight figurine holding a sword, approximately 10cm tall, with detailed armour plating and a removable helmet…"
            rows={6}
            className="w-full resize-none text-cream text-sm leading-relaxed rounded p-4 mb-3"
            style={{ background: 'rgba(15,26,18,0.6)', border: '1px solid rgba(58,102,71,0.3)' }}
          />
          <div className="flex items-center justify-between">
            <span className="font-mono-dm text-xs text-stone">{prompt.length} / 500</span>
            <Button variant="brass" onClick={handleSubmit} loading={loading} disabled={!prompt.trim()}>
              ✦ Generate Model
            </Button>
          </div>
          {loading && (
            <div className="mt-6">
              <div className="h-1 bg-fern/20 rounded overflow-hidden">
                <div className="h-full bg-brass rounded progress-bar w-1/3" />
              </div>
              <p className="font-ui text-sm text-stone text-center mt-3">
                Your model is being generated… estimated 30–60 seconds.
              </p>
            </div>
          )}
        </div>
      </div>
    </FadeUp>
  )
}

function ImageInput({ onGenerate }: { onGenerate: (file: File) => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)

  const handleFile = (f: File) => {
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files[0]
    if (f && ['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) handleFile(f)
  }

  const handleSubmit = async () => {
    if (!file) return
    setLoading(true)
    await onGenerate(file)
    setLoading(false)
  }

  return (
    <FadeUp>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Step 2</p>
          <h2 className="font-display text-4xl text-cream">Upload your image</h2>
        </div>
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
            dragging ? 'border-brass bg-brass/5' : 'border-fern/30 hover:border-fern/60'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          {preview ? (
            <div className="relative">
              <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
              <button
                onClick={() => { setFile(null); setPreview(null) }}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-deep-forest flex items-center justify-center text-stone hover:text-brass"
              >
                <X size={14} />
              </button>
              <p className="mt-4 font-mono-dm text-xs text-stone">{file?.name}</p>
            </div>
          ) : (
            <>
              <ImageIcon size={48} className="text-stone mx-auto mb-4" />
              <p className="font-ui text-cream text-base mb-2">Drop an image here</p>
              <p className="font-ui text-stone text-sm mb-6">JPG, PNG, or WEBP — max 10MB</p>
              <label className="cursor-pointer bg-brass text-deep-forest font-ui font-medium text-sm px-6 py-3 rounded hover:bg-brass-light transition-colors">
                Browse files
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
              </label>
            </>
          )}
        </div>
        {file && (
          <div className="mt-6 text-right">
            <Button variant="brass" onClick={handleSubmit} loading={loading}>
              ✦ Generate from Image
            </Button>
          </div>
        )}
      </div>
    </FadeUp>
  )
}

function ModelUploadInput({ onUpload }: { onUpload: (url: string) => void }) {
  const [file, setFile] = useState<File | null>(null)
  const [dragging, setDragging] = useState(false)

  const handleFile = (f: File) => {
    setFile(f)
    const url = URL.createObjectURL(f)
    onUpload(url)
  }

  return (
    <FadeUp>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Step 2</p>
          <h2 className="font-display text-4xl text-cream">Upload your 3D model</h2>
        </div>
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
            dragging ? 'border-brass bg-brass/5' : 'border-fern/30 hover:border-fern/60'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault(); setDragging(false)
            const f = e.dataTransfer.files[0]
            if (f) handleFile(f)
          }}
        >
          {file ? (
            <div>
              <Upload size={48} className="text-brass mx-auto mb-4" />
              <p className="font-ui text-cream text-base mb-1">{file.name}</p>
              <p className="font-mono-dm text-xs text-stone">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              <p className="font-ui text-sm text-fern mt-3">✓ File ready — advancing to customisation…</p>
            </div>
          ) : (
            <>
              <FileText size={48} className="text-stone mx-auto mb-4" />
              <p className="font-ui text-cream text-base mb-2">Drop your 3D file here</p>
              <p className="font-ui text-stone text-sm mb-6">.STL, .OBJ, or .GLB — max 50MB</p>
              <label className="cursor-pointer bg-brass text-deep-forest font-ui font-medium text-sm px-6 py-3 rounded hover:bg-brass-light transition-colors">
                Browse files
                <input
                  type="file"
                  accept=".stl,.obj,.glb"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
              </label>
            </>
          )}
        </div>
      </div>
    </FadeUp>
  )
}

// ─── Step 3: Preview ──────────────────────────────────────────────────────────
function ModelPreview({
  modelUrl,
  onApprove,
  onRegenerate,
  onEditPrompt,
}: {
  modelUrl: string
  onApprove: () => void
  onRegenerate: () => void
  onEditPrompt: () => void
}) {
  return (
    <FadeUp>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Step 3</p>
          <h2 className="font-display text-4xl text-cream">Review your model</h2>
          <p className="font-ui text-stone text-sm mt-2">
            Rotate, zoom, and pan to inspect. Approve to proceed or regenerate.
          </p>
        </div>

        <div className="rounded-lg overflow-hidden mb-6" style={{ background: '#0F1A12', height: '450px' }}>
          <ModelViewer modelUrl={modelUrl} />
        </div>

        <div className="bg-forest border border-amber-600/20 rounded-lg p-4 mb-6 text-center">
          <p className="font-mono-dm text-xs text-stone">
            ⚠ You are approving this model for printing. No changes can be made after payment.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <Button variant="brass" size="lg" onClick={onApprove}>
            ✦ Approve & Continue →
          </Button>
          <Button variant="ghost" onClick={onRegenerate}>
            <RotateCcw size={16} /> Regenerate
          </Button>
          <Button variant="ghost" onClick={onEditPrompt}>
            ✎ Edit Prompt
          </Button>
        </div>
      </div>
    </FadeUp>
  )
}

// ─── Step 4: Customise ────────────────────────────────────────────────────────
function Customise({
  material, setMaterial, colour, setColour, size, setSize, quantity, setQuantity, onNext,
}: {
  material: string; setMaterial: (v: string) => void
  colour: string; setColour: (v: string) => void
  size: string; setSize: (v: string) => void
  quantity: number; setQuantity: (v: number) => void
  onNext: () => void
}) {
  const colours = COLOURS[material as keyof typeof COLOURS] || COLOURS.PLA

  return (
    <FadeUp>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Step 4</p>
          <h2 className="font-display text-4xl text-cream">Customise your order</h2>
        </div>

        <div className="space-y-8">
          {/* Material */}
          <div>
            <p className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-3">Material</p>
            <div className="grid grid-cols-3 gap-3">
              {MATERIALS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => { setMaterial(m.id); setColour('') }}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    material === m.id ? 'border-brass bg-brass/10' : 'border-fern/20 hover:border-fern/60'
                  }`}
                >
                  <p className={`font-ui font-medium text-sm mb-1 ${material === m.id ? 'text-brass' : 'text-cream'}`}>
                    {m.label}
                  </p>
                  <p className="font-ui text-xs text-stone leading-relaxed">{m.desc}</p>
                  {m.upcharge > 0 && (
                    <p className="font-mono-dm text-xs text-brass mt-2">+£{m.upcharge}</p>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Colour */}
          <div>
            <p className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-3">Colour</p>
            <div className="flex flex-wrap gap-2">
              {colours.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColour(c.name)}
                  title={c.name}
                  className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-110 ${
                    colour === c.name ? 'border-brass scale-110' : 'border-transparent'
                  }`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
            {colour && <p className="font-mono-dm text-xs text-stone mt-2">{colour}</p>}
          </div>

          {/* Size */}
          <div>
            <p className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-3">Size</p>
            <div className="grid grid-cols-3 gap-3">
              {SIZES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSize(s.id)}
                  className={`p-4 rounded-lg border text-center transition-all ${
                    size === s.id ? 'border-brass bg-brass/10' : 'border-fern/20 hover:border-fern/60'
                  }`}
                >
                  <p className={`font-ui font-medium text-sm ${size === s.id ? 'text-brass' : 'text-cream'}`}>{s.label}</p>
                  <p className="font-mono-dm text-xs text-stone mt-1">{s.dims}</p>
                  <p className="font-mono-dm text-xs text-stone/60">{s.weight}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p className="font-mono-dm text-xs text-stone uppercase tracking-widest mb-3">Quantity</p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded border border-fern/30 text-cream hover:border-brass hover:text-brass transition-colors font-display text-xl"
              >−</button>
              <span className="font-display text-2xl text-cream w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(10, quantity + 1))}
                className="w-10 h-10 rounded border border-fern/30 text-cream hover:border-brass hover:text-brass transition-colors font-display text-xl"
              >+</button>
            </div>
          </div>

          <div className="pt-4">
            <Button variant="brass" size="lg" className="w-full" onClick={onNext} disabled={!colour || !size}>
              Continue to Pricing →
            </Button>
          </div>
        </div>
      </div>
    </FadeUp>
  )
}

// ─── Step 5: Pricing Summary ──────────────────────────────────────────────────
function PricingSummary({
  prompt, material, colour, size, quantity, onCheckout,
}: {
  prompt: string; material: string; colour: string; size: string; quantity: number; onCheckout: () => void
}) {
  const sizeData = SIZES.find((s) => s.id === size)!
  const materialData = MATERIALS.find((m) => m.id === material)!

  const basePrintCost = size === 'Small' ? 12 : size === 'Large' ? 32 : 20
  const materialUpcharge = materialData.upcharge
  const sizeMultiplier = sizeData.multiplier
  const platformFee = Math.round((basePrintCost + materialUpcharge) * 0.15 * 100) / 100
  const subtotal = Math.round((basePrintCost + materialUpcharge + platformFee) * sizeMultiplier * quantity * 100) / 100
  const shipping = subtotal > 50 ? 0 : 4.99
  const total = Math.round((subtotal + shipping) * 100) / 100

  const deliveryDate = new Date()
  deliveryDate.setDate(deliveryDate.getDate() + (material === 'Resin' ? 7 : 5))

  return (
    <FadeUp>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="font-mono-dm text-xs text-brass tracking-widest uppercase mb-3">Step 5</p>
          <h2 className="font-display text-4xl text-cream">Pricing Summary</h2>
        </div>

        <div className="bg-forest border border-fern/20 rounded-lg overflow-hidden mb-6">
          {/* Order preview */}
          <div className="p-6 border-b border-fern/20">
            <p className="font-mono-dm text-xs text-stone mb-2">Your order</p>
            <p className="font-display text-lg text-cream">{prompt || 'Custom 3D Print'}</p>
            <div className="flex gap-3 mt-2">
              <span className="font-mono-dm text-xs text-stone border border-fern/30 px-2 py-0.5 rounded">{material}</span>
              <span className="font-mono-dm text-xs text-stone border border-fern/30 px-2 py-0.5 rounded">{size}</span>
              <span className="font-mono-dm text-xs text-stone border border-fern/30 px-2 py-0.5 rounded">{colour}</span>
              <span className="font-mono-dm text-xs text-stone border border-fern/30 px-2 py-0.5 rounded">Qty: {quantity}</span>
            </div>
          </div>

          {/* Line items */}
          <div className="p-6 space-y-3">
            {[
              { label: 'Base print cost', val: `£${basePrintCost.toFixed(2)}` },
              { label: 'Material upcharge', val: materialUpcharge > 0 ? `£${materialUpcharge.toFixed(2)}` : 'Included' },
              { label: 'Size multiplier', val: `×${sizeMultiplier}` },
              { label: 'Platform fee (15%)', val: `£${platformFee.toFixed(2)}` },
            ].map(({ label, val }) => (
              <div key={label} className="flex justify-between font-ui text-sm">
                <span className="text-stone">{label}</span>
                <span className="text-cream">{val}</span>
              </div>
            ))}
            <div className="border-t border-fern/20 pt-3 flex justify-between font-ui text-sm">
              <span className="text-stone">Subtotal</span>
              <span className="text-cream">£{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-ui text-sm">
              <span className="text-stone">Shipping</span>
              <span className="text-cream">{shipping === 0 ? 'Free' : `£${shipping.toFixed(2)}`}</span>
            </div>
            <div className="border-t border-fern/20 pt-3 flex justify-between">
              <span className="font-display text-xl text-cream">Total</span>
              <span className="font-display text-xl text-brass">£{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="px-6 pb-6">
            <div className="bg-deep-forest rounded p-3 flex items-center justify-between">
              <span className="font-mono-dm text-xs text-stone">Estimated delivery</span>
              <span className="font-mono-dm text-xs text-cream">
                {deliveryDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        <Button variant="brass" size="lg" className="w-full" onClick={onCheckout}>
          Proceed to Checkout →
        </Button>
        <p className="text-center font-mono-dm text-xs text-stone mt-3">
          Secured by Stripe · All major cards accepted
        </p>
      </div>
    </FadeUp>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
function CreatePageInner() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const initialMode = (searchParams.get('mode') as Mode) || null
  const initialPrompt = searchParams.get('prompt') || ''

  const [step, setStep] = useState(initialMode ? 2 : 1)
  const [mode, setMode] = useState<Mode>(initialMode || 'describe')
  const [prompt, setPrompt] = useState(initialPrompt)
  const [modelUrl, setModelUrl] = useState('')
  const [material, setMaterial] = useState('PLA')
  const [colour, setColour] = useState('')
  const [size, setSize] = useState('Medium')
  const [quantity, setQuantity] = useState(1)

  const handleModeSelect = (m: Mode) => {
    setMode(m)
    setStep(2)
  }

  const handleTextGenerate = async (p: string) => {
    setPrompt(p)
    try {
      const res = await fetch('/api/generate/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: p }),
      })
      const data = await res.json()
      if (data.modelUrl) {
        setModelUrl(data.modelUrl)
        setStep(3)
      }
    } catch {
      // Use placeholder GLB for demo
      setModelUrl('/demo-model.glb')
      setStep(3)
    }
  }

  const handleImageGenerate = async (file: File) => {
    try {
      const form = new FormData()
      form.append('image', file)
      const res = await fetch('/api/generate/image', { method: 'POST', body: form })
      const data = await res.json()
      setModelUrl(data.modelUrl || '/demo-model.glb')
      setStep(3)
    } catch {
      setModelUrl('/demo-model.glb')
      setStep(3)
    }
  }

  const handleModelUpload = (url: string) => {
    setModelUrl(url)
    setTimeout(() => setStep(4), 1000) // Skip preview for direct uploads
  }

  const handleCheckout = async () => {
    try {
      // Create order first
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, material, colour, size, quantity, modelUrl }),
      })
      const order = await orderRes.json()

      if (order.id) {
        const checkoutRes = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: order.id }),
        })
        const checkout = await checkoutRes.json()
        if (checkout.url) {
          window.location.href = checkout.url
        }
      }
    } catch {
      router.push('/dashboard')
    }
  }

  return (
    <>
      <StepIndicator current={step} />
      <div className="min-h-screen pt-12 pb-24 px-6">
        {step === 1 && <ModeSelect onSelect={handleModeSelect} />}
        {step === 2 && mode === 'describe' && (
          <DescribeInput onGenerate={handleTextGenerate} initialPrompt={initialPrompt} />
        )}
        {step === 2 && mode === 'image' && (
          <ImageInput onGenerate={handleImageGenerate} />
        )}
        {step === 2 && mode === 'upload' && (
          <ModelUploadInput onUpload={handleModelUpload} />
        )}
        {step === 3 && (
          <ModelPreview
            modelUrl={modelUrl}
            onApprove={() => setStep(4)}
            onRegenerate={() => setStep(2)}
            onEditPrompt={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <Customise
            material={material} setMaterial={setMaterial}
            colour={colour} setColour={setColour}
            size={size} setSize={setSize}
            quantity={quantity} setQuantity={setQuantity}
            onNext={() => setStep(5)}
          />
        )}
        {step === 5 && (
          <PricingSummary
            prompt={prompt}
            material={material}
            colour={colour}
            size={size}
            quantity={quantity}
            onCheckout={() => { setStep(6); handleCheckout() }}
          />
        )}
        {step === 6 && (
          <FadeUp>
            <div className="max-w-md mx-auto text-center py-20">
              <div className="w-16 h-16 border-2 border-brass border-t-transparent rounded-full animate-spin mx-auto mb-6" />
              <h2 className="font-display text-3xl text-cream mb-3">Redirecting to checkout…</h2>
              <p className="font-ui text-stone text-sm">Securing your order with Stripe.</p>
            </div>
          </FadeUp>
        )}
      </div>
    </>
  )
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <CreatePageInner />
    </Suspense>
  )
}
