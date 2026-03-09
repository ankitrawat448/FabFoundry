'use client'

import { useState, FormEvent } from 'react'
import Link from 'next/link'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

function FFLogo() {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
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

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!name.trim()) newErrors.name = 'Name is required'
    if (!email.includes('@')) newErrors.email = 'Enter a valid email'
    if (password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    if (password !== confirm) newErrors.confirm = 'Passwords do not match'
    if (!agreed) newErrors.terms = 'You must agree to the terms'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await res.json()

      if (!res.ok) {
        setErrors({ email: data.error || 'Registration failed' })
        return
      }

      // Auto sign in after registration
      await signIn('credentials', { email, password, redirect: false })
      router.push('/dashboard')
    } catch {
      setErrors({ email: 'Something went wrong. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = () => {
    signIn('google', { callbackUrl: '/dashboard' })
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-24"
      style={{
        background: 'var(--deep-forest)',
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(184,147,58,0.03) 3px, rgba(184,147,58,0.03) 4px)',
      }}
    >
      <div className="w-full max-w-md">
        <FFLogo />

        <div className="bg-forest border border-fern/20 rounded-xl p-8">
          <h1 className="font-display text-3xl text-cream text-center mb-2">Create your account</h1>
          <p className="font-ui text-stone text-sm text-center mb-8">
            Join FabFoundry and start creating in minutes
          </p>

          {/* Google OAuth */}
          <button
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-3 py-3 rounded border border-fern/30 text-cream font-ui text-sm hover:border-fern hover:bg-fern/10 transition-all mb-6"
            style={{ background: 'rgba(58,102,71,0.1)' }}
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.4 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l6-6C34.5 6.2 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.1-4z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.9 5C15 16.5 19.2 14 24 14c3 0 5.7 1.1 7.8 2.9l6-6C34.5 6.2 29.5 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 10-1.9 13.6-5.1l-6.3-5.3C29.5 35.3 26.9 36 24 36c-5.2 0-9.6-3.5-11.2-8.3l-6.9 5.4C9.6 39.5 16.3 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.9 2.5-2.6 4.6-4.8 6l6.3 5.3C40.4 36 43.7 30.5 43.7 24c0-1.3-.1-2.7-.1-4z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-fern/20" />
            <span className="font-mono-dm text-xs text-stone">or</span>
            <div className="flex-1 h-px bg-fern/20" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Smith"
              error={errors.name}
              required
              autoComplete="name"
            />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              error={errors.email}
              required
              autoComplete="email"
            />
            <div className="relative">
              <Input
                label="Password"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                error={errors.password}
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 bottom-3 text-stone hover:text-cream transition-colors"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <Input
              label="Confirm Password"
              type={showPass ? 'text' : 'password'}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat your password"
              error={errors.confirm}
              required
              autoComplete="new-password"
            />

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-amber-600 cursor-pointer"
              />
              <span className="font-ui text-sm text-stone">
                I agree to the{' '}
                <Link href="/terms" className="text-brass hover:underline">Terms & Conditions</Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-brass hover:underline">Privacy Policy</Link>
              </span>
            </label>
            {errors.terms && <p className="text-red-400 text-xs font-ui">{errors.terms}</p>}

            <Button type="submit" variant="brass" className="w-full" loading={loading}>
              Create Account
            </Button>
          </form>

          <p className="text-center font-ui text-sm text-stone mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-brass hover:text-brass-light transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
