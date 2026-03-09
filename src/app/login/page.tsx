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

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError('Invalid email or password. Please try again.')
    } else {
      router.push('/dashboard')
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
          <h1 className="font-display text-3xl text-cream text-center mb-2">Welcome back</h1>
          <p className="font-ui text-stone text-sm text-center mb-8">Sign in to your FabFoundry account</p>

          {error && (
            <div className="mb-5 p-3 bg-red-900/30 border border-red-500/40 rounded text-red-400 font-ui text-sm">
              {error}
            </div>
          )}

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
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
            <div className="relative">
              <Input
                label="Password"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 bottom-3 text-stone hover:text-cream transition-colors"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div className="text-right">
              <Link href="/forgot-password" className="font-ui text-xs text-stone hover:text-brass transition-colors">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" variant="brass" className="w-full" loading={loading}>
              Sign In
            </Button>
          </form>

          <p className="text-center font-ui text-sm text-stone mt-6">
            Don't have an account?{' '}
            <Link href="/signup" className="text-brass hover:text-brass-light transition-colors">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
