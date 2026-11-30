import { useState, type FormEvent } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import Logo from '../components/Logo'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { useAuth } from '../auth/AuthContext'
import { LockIcon, UserIcon, ArrowRightIcon } from '../components/icons'

export default function Login() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname || '/'

  if (isAuthenticated) return <Navigate to={from} replace />

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    login(email.trim())
    navigate(from, { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Brand panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-maroon px-8 py-10 text-cream lg:w-1/2 lg:px-14 lg:py-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 60%, #fff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative z-10 flex flex-1 items-center">
          <div className="max-w-md">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">
              SEC Career Fair &middot; Feb 3&ndash;4, 2027
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Student Career Fair Hub
            </h1>
          </div>
        </div>
        <p className="relative z-10 text-xs text-cream/50">
          Legends Event Center &middot; Bryan, TX
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center bg-cream px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo tone="maroon" withWordmark />
          </div>
          <h2 className="font-serif text-2xl font-semibold text-maroon-deep">Student sign in</h2>
          <p className="mt-1 text-sm text-gray-600">
            Use your TAMU email to continue. This is a demo &mdash; any email works.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              id="email"
              type="email"
              label="Email"
              placeholder="netid@tamu.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<UserIcon className="h-4 w-4" />}
              autoFocus
            />
            <Input
              id="password"
              type="password"
              label="Password"
              placeholder={'\u2022'.repeat(8)}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<LockIcon className="h-4 w-4" />}
            />
            <Button type="submit" size="lg" className="w-full">
              Sign in <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-500">
            By continuing you agree to the SEC Career Fair code of conduct.
          </p>
        </div>
      </div>
    </div>
  )
}
