'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mail, Lock, User, Phone, ArrowRight, Eye, EyeOff } from 'lucide-react'

type DevRole = 'client' | 'trainer' | 'admin'

const DEV_BYPASS: { role: DevRole; label: string }[] = [
  { role: 'client', label: 'Client' },
  { role: 'trainer', label: 'Trainer' },
  { role: 'admin', label: 'Admin' },
]

export default function LoginPage() {
  const router = useRouter()
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  function handleDevBypass(role: DevRole) {
    localStorage.setItem('dev_user_role', role)
    router.push('/dashboard')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4"
      style={{ backgroundColor: '#0d110e' }}
    >
      <div
        className="w-full max-w-md rounded-3xl border p-8 sm:p-10"
        style={{
          backgroundColor: '#131915',
          borderColor: 'rgba(197, 168, 128, 0.2)',
        }}
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <h1
            className="font-serif text-3xl font-semibold uppercase tracking-tight"
            style={{ color: '#f4f1ea' }}
          >
            {isSignUp ? 'Join the' : 'Welcome back,'}
            <br />
            <span style={{ color: '#c5a880' }}>
              {isSignUp ? 'Regiment' : 'Scout'}
            </span>
          </h1>
          <p
            className="mt-2 text-sm"
            style={{ color: 'rgba(244, 241, 234, 0.55)' }}
          >
            {isSignUp
              ? 'Submit your request to begin training'
              : 'Sign in to your account'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <>
              <label className="block">
                <span className="sr-only">Name</span>
                <div
                  className="flex items-center gap-3 rounded-xl border px-4 transition-colors focus-within:border-[#c5a880]"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.2)',
                    backgroundColor: 'rgba(244, 241, 234, 0.03)',
                  }}
                >
                  <User className="h-4 w-4 shrink-0" style={{ color: '#c5a880' }} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full bg-transparent py-3.5 text-sm placeholder:text-[rgba(244,241,234,0.35)] focus:outline-none"
                    style={{ color: '#f4f1ea' }}
                  />
                </div>
              </label>

              <label className="block">
                <span className="sr-only">Phone</span>
                <div
                  className="flex items-center gap-3 rounded-xl border px-4 transition-colors focus-within:border-[#c5a880]"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.2)',
                    backgroundColor: 'rgba(244, 241, 234, 0.03)',
                  }}
                >
                  <Phone className="h-4 w-4 shrink-0" style={{ color: '#c5a880' }} />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone"
                    required
                    className="w-full bg-transparent py-3.5 text-sm placeholder:text-[rgba(244,241,234,0.35)] focus:outline-none"
                    style={{ color: '#f4f1ea' }}
                  />
                </div>
              </label>
            </>
          )}

          <label className="block">
            <span className="sr-only">Email</span>
            <div
              className="flex items-center gap-3 rounded-xl border px-4 transition-colors focus-within:border-[#c5a880]"
              style={{
                borderColor: 'rgba(197, 168, 128, 0.2)',
                backgroundColor: 'rgba(244, 241, 234, 0.03)',
              }}
            >
              <Mail className="h-4 w-4 shrink-0" style={{ color: '#c5a880' }} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
                className="w-full bg-transparent py-3.5 text-sm placeholder:text-[rgba(244,241,234,0.35)] focus:outline-none"
                style={{ color: '#f4f1ea' }}
              />
            </div>
          </label>

          <label className="block">
            <span className="sr-only">Password</span>
            <div
              className="flex items-center gap-3 rounded-xl border px-4 transition-colors focus-within:border-[#c5a880]"
              style={{
                borderColor: 'rgba(197, 168, 128, 0.2)',
                backgroundColor: 'rgba(244, 241, 234, 0.03)',
              }}
            >
              <Lock className="h-4 w-4 shrink-0" style={{ color: '#c5a880' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full bg-transparent py-3.5 text-sm placeholder:text-[rgba(244,241,234,0.35)] focus:outline-none"
                style={{ color: '#f4f1ea' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="shrink-0"
                style={{ color: 'rgba(244, 241, 234, 0.4)' }}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            className="group mt-2 flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-300 hover:brightness-110"
            style={{
              backgroundColor: '#c5a880',
              color: '#0d110e',
            }}
          >
            {isSignUp ? 'Submit Request' : 'Sign In'}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </form>

        {/* Toggle sign-up / sign-in */}
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setIsSignUp((v) => !v)}
            className="text-xs uppercase tracking-[0.18em] transition-colors hover:text-[#c5a880]"
            style={{ color: 'rgba(244, 241, 234, 0.5)' }}
          >
            {isSignUp
              ? 'Already have an account? Sign In'
              : "Don't have an account? Submit Request"}
          </button>
        </div>

        {/* Divider */}
        <div className="my-8 flex items-center gap-3">
          <span className="h-px flex-1" style={{ backgroundColor: 'rgba(197, 168, 128, 0.15)' }} />
          <span
            className="text-[10px] uppercase tracking-[0.2em]"
            style={{ color: 'rgba(244, 241, 234, 0.3)' }}
          >
            Dev Bypass (No-password entry)
          </span>
          <span className="h-px flex-1" style={{ backgroundColor: 'rgba(197, 168, 128, 0.15)' }} />
        </div>

        {/* Dev bypass buttons */}
        <div className="flex gap-3">
          {DEV_BYPASS.map(({ role, label }) => (
            <button
              key={role}
              type="button"
              onClick={() => handleDevBypass(role)}
              className="flex-1 rounded-xl border px-3 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5"
              style={{
                borderColor: 'rgba(197, 168, 128, 0.25)',
                color: 'rgba(244, 241, 234, 0.7)',
                backgroundColor: 'rgba(197, 168, 128, 0.06)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
