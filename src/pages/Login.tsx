import { useState, type FormEvent } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import Logo from '../components/Logo'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { useAuth } from '../auth/AuthContext'
import {
  TAMU_EMAIL_REQUIRED_MESSAGE,
  isAllowedTamuEmail,
} from '../lib/tamuAllowlist'
import { LockIcon, UserIcon, ArrowRightIcon } from '../components/icons'

type AuthView = 'sign-in' | 'sign-up' | 'reset' | 'confirm-email' | 'reset-sent'

function errorMessage(err: unknown, fallback: string): string {
  return err instanceof Error && err.message ? err.message : fallback
}

export default function Login() {
  const { isAuthenticated, isDemoAuth, signIn, signUp, resetPassword } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [view, setView] = useState<AuthView>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname || '/'

  if (isAuthenticated) return <Navigate to={from} replace />

  const switchView = (next: AuthView) => {
    setView(next)
    setError('')
    setBusy(false)
  }

  const rejectNonTamu = (address: string): boolean => {
    if (isDemoAuth) return false
    if (isAllowedTamuEmail(address)) return false
    setError(TAMU_EMAIL_REQUIRED_MESSAGE)
    return true
  }

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault()
    const address = email.trim()
    if (!address) {
      setError('Enter your email.')
      return
    }
    if (!isDemoAuth && !password) {
      setError('Enter your password.')
      return
    }
    if (rejectNonTamu(address)) return

    setBusy(true)
    setError('')
    try {
      await signIn(address, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(errorMessage(err, 'Could not sign in.'))
    } finally {
      setBusy(false)
    }
  }

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault()
    const address = email.trim()
    if (!address) {
      setError('Enter your email.')
      return
    }
    if (!password) {
      setError('Enter a password.')
      return
    }
    if (rejectNonTamu(address)) return

    setBusy(true)
    setError('')
    try {
      const result = await signUp(address, password)
      if (result.needsEmailConfirmation) {
        setView('confirm-email')
        setPassword('')
      } else {
        navigate(from, { replace: true })
      }
    } catch (err) {
      setError(errorMessage(err, 'Could not create an account.'))
    } finally {
      setBusy(false)
    }
  }

  const handleReset = async (e: FormEvent) => {
    e.preventDefault()
    const address = email.trim()
    if (!address) {
      setError('Enter your email.')
      return
    }
    if (rejectNonTamu(address)) return

    if (isDemoAuth) {
      setError('Demo bypass is on. Password reset emails are not sent.')
      return
    }

    setBusy(true)
    setError('')
    try {
      await resetPassword(address)
      setView('reset-sent')
    } catch (err) {
      setError(errorMessage(err, 'Could not send a password reset email.'))
    } finally {
      setBusy(false)
    }
  }

  const heading =
    view === 'sign-up'
      ? 'Create account'
      : view === 'reset' || view === 'reset-sent'
        ? 'Reset password'
        : view === 'confirm-email'
          ? 'Check your TAMU email'
          : 'Student sign in'

  const subtitle = isDemoAuth
    ? 'Demo bypass is on. Any email signs you in, and the password is not checked.'
    : view === 'sign-up'
      ? 'Create an account with your TAMU email. We will send a confirmation link.'
      : view === 'reset'
        ? 'Enter your TAMU email and we will send a reset link.'
        : view === 'confirm-email'
          ? `We sent a confirmation link to ${email.trim()}. Open it, then sign in.`
          : view === 'reset-sent'
            ? `If an account exists for ${email.trim()}, check that TAMU inbox for a reset link.`
            : 'Use your TAMU email and password to continue.'

  const textLinkClass =
    'font-medium text-maroon underline decoration-maroon/30 underline-offset-2 transition hover:decoration-maroon disabled:cursor-not-allowed disabled:opacity-50'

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
          {isDemoAuth && (
            <p className="mb-3 inline-flex rounded-full bg-maroon/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-maroon">
              Demo bypass
            </p>
          )}
          <h2 className="font-serif text-2xl font-semibold text-maroon-deep">{heading}</h2>
          <p className="mt-1 text-sm text-gray-600">{subtitle}</p>

          {view === 'confirm-email' || view === 'reset-sent' ? (
            <div className="mt-6">
              <Button
                type="button"
                size="lg"
                className="w-full"
                onClick={() => switchView('sign-in')}
              >
                Back to sign in
              </Button>
            </div>
          ) : view === 'reset' ? (
            <form onSubmit={handleReset} className="mt-6 space-y-4">
              <Input
                id="email"
                type="email"
                label="Email"
                placeholder="netid@tamu.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<UserIcon className="h-4 w-4" />}
                autoFocus
                autoComplete="email"
              />
              {error && (
                <p className="text-sm text-red-700" role="alert">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {busy ? 'Sending…' : 'Send reset link'}
              </Button>
              <p className="text-center text-sm text-gray-600">
                <button
                  type="button"
                  className={textLinkClass}
                  onClick={() => switchView('sign-in')}
                  disabled={busy}
                >
                  Back to sign in
                </button>
              </p>
            </form>
          ) : (
            <form
              onSubmit={view === 'sign-up' ? handleSignUp : handleSignIn}
              className="mt-6 space-y-4"
            >
              <Input
                id="email"
                type="email"
                label="Email"
                placeholder="netid@tamu.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<UserIcon className="h-4 w-4" />}
                autoFocus
                autoComplete="email"
              />
              <Input
                id="password"
                type="password"
                label="Password"
                placeholder={'\u2022'.repeat(8)}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<LockIcon className="h-4 w-4" />}
                autoComplete={view === 'sign-up' ? 'new-password' : 'current-password'}
              />
              {view === 'sign-in' && (
                <p className="text-right text-sm">
                  <button
                    type="button"
                    className={textLinkClass}
                    onClick={() => switchView('reset')}
                    disabled={busy}
                  >
                    Forgot password?
                  </button>
                </p>
              )}
              {error && (
                <p className="text-sm text-red-700" role="alert">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {busy
                  ? view === 'sign-up'
                    ? 'Creating account…'
                    : 'Signing in…'
                  : view === 'sign-up'
                    ? 'Create account'
                    : 'Sign in'}{' '}
                {!busy && <ArrowRightIcon className="h-4 w-4" />}
              </Button>
              <p className="text-center text-sm text-gray-600">
                {view === 'sign-up' ? (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      className={textLinkClass}
                      onClick={() => switchView('sign-in')}
                      disabled={busy}
                    >
                      Sign in
                    </button>
                  </>
                ) : (
                  <>
                    Need an account?{' '}
                    <button
                      type="button"
                      className={textLinkClass}
                      onClick={() => switchView('sign-up')}
                      disabled={busy}
                    >
                      Create account
                    </button>
                  </>
                )}
              </p>
            </form>
          )}

          <p className="mt-6 text-center text-xs text-gray-500">
            By continuing you agree to the SEC Career Fair code of conduct.
          </p>
        </div>
      </div>
    </div>
  )
}
