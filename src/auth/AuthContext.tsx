import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AuthError, User } from '@supabase/supabase-js'
import { getSupabase, isSupabaseConfigured, supabase } from '../lib/supabase'
import {
  TAMU_EMAIL_REQUIRED_MESSAGE,
  isAllowedTamuEmail,
  normalizeEmail,
} from '../lib/tamuAllowlist'

interface Student {
  name: string
  email: string
  major: string
  classYear: string
}

export interface SignUpResult {
  /** True when Supabase created the user but still requires email confirmation. */
  needsEmailConfirmation: boolean
}

interface AuthState {
  student: Student | null
  isAuthenticated: boolean
  isLoading: boolean
  isDemoAuth: boolean
  /** Existing login page API. Demo mode signs in with any email; real mode requires password via signIn. */
  login: (email: string) => void
  logout: () => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<SignUpResult>
  resetPassword: (email: string) => Promise<void>
}

const STORAGE_KEY = 'scfh.student'
const PLACEHOLDER_MAJOR = 'Computer Engineering'
const PLACEHOLDER_CLASS_YEAR = 'Junior'

const AuthContext = createContext<AuthState | undefined>(undefined)

function demoAuthFlag(): string {
  return (import.meta.env.VITE_DEMO_AUTH ?? '').trim().toLowerCase()
}

/**
 * Demo bypass: VITE_DEMO_AUTH=true keeps the mock login, including any email.
 * Missing Supabase keys also stay in demo mode so local work does not break.
 */
export const isDemoAuth =
  !isSupabaseConfigured || demoAuthFlag() === 'true' || demoAuthFlag() === '1'

/** Derive a friendly display name from an email local-part. */
function nameFromEmail(email: string): string {
  const local = email.split('@')[0] || 'Aggie Student'
  return local
    .replace(/[._-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function placeholderStudent(email: string): Student {
  return {
    name: nameFromEmail(email),
    email,
    major: PLACEHOLDER_MAJOR,
    classYear: PLACEHOLDER_CLASS_YEAR,
  }
}

function studentFromUser(user: User): Student | null {
  const email = user.email?.trim()
  if (!email) return null
  return placeholderStudent(email)
}

function readDemoStudent(): Student | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Student) : null
  } catch {
    return null
  }
}

function requireTamuEmail(email: string): string {
  const normalized = normalizeEmail(email)
  if (!isAllowedTamuEmail(normalized)) {
    throw new Error(TAMU_EMAIL_REQUIRED_MESSAGE)
  }
  return normalized
}

function authRedirectTo(): string {
  return `${window.location.origin}/login`
}

function mapAuthError(error: AuthError, fallback: string): Error {
  const code = error.code ?? ''
  const message = error.message.toLowerCase()

  if (code === 'invalid_credentials' || message.includes('invalid login')) {
    return new Error('Wrong email or password.')
  }
  if (
    code === 'email_not_confirmed' ||
    message.includes('email not confirmed')
  ) {
    return new Error('Confirm your TAMU email before signing in.')
  }
  if (
    code === 'user_already_exists' ||
    message.includes('already registered')
  ) {
    return new Error('An account with this email already exists. Sign in instead.')
  }
  if (
    code === 'over_email_send_rate_limit' ||
    message.includes('rate limit')
  ) {
    return new Error('Too many emails sent. Wait a moment and try again.')
  }
  if (message.includes('password') && message.includes('least')) {
    return new Error(error.message)
  }
  return new Error(error.message || fallback)
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(() =>
    isDemoAuth ? readDemoStudent() : null,
  )
  const [isLoading, setIsLoading] = useState(!isDemoAuth)

  useEffect(() => {
    if (!isDemoAuth) return
    if (student) localStorage.setItem(STORAGE_KEY, JSON.stringify(student))
    else localStorage.removeItem(STORAGE_KEY)
  }, [student])

  useEffect(() => {
    if (isDemoAuth || !supabase) {
      setIsLoading(false)
      return
    }

    let cancelled = false
    const client = supabase

    client.auth.getSession().then(({ data, error }) => {
      if (cancelled) return
      if (error) {
        setStudent(null)
      } else {
        setStudent(data.session?.user ? studentFromUser(data.session.user) : null)
      }
      setIsLoading(false)
    })

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      if (cancelled) return
      setStudent(session?.user ? studentFromUser(session.user) : null)
    })

    return () => {
      cancelled = true
      subscription.unsubscribe()
    }
  }, [])

  const applyDemoLogin = useCallback((email: string) => {
    const trimmed = email.trim()
    if (!trimmed) return
    setStudent(placeholderStudent(trimmed))
  }, [])

  const login = useCallback(
    (email: string) => {
      if (isDemoAuth) {
        applyDemoLogin(email)
      }
    },
    [applyDemoLogin],
  )

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (isDemoAuth) {
        applyDemoLogin(email)
        return
      }

      const tamuEmail = requireTamuEmail(email)
      const { data, error } = await getSupabase().auth.signInWithPassword({
        email: tamuEmail,
        password,
      })
      if (error) throw mapAuthError(error, 'Could not sign in.')
      setStudent(data.user ? studentFromUser(data.user) : null)
    },
    [applyDemoLogin],
  )

  const signUp = useCallback(async (email: string, password: string) => {
    if (isDemoAuth) {
      applyDemoLogin(email)
      return { needsEmailConfirmation: false }
    }

    const tamuEmail = requireTamuEmail(email)
    const { data, error } = await getSupabase().auth.signUp({
      email: tamuEmail,
      password,
      options: { emailRedirectTo: authRedirectTo() },
    })
    if (error) throw mapAuthError(error, 'Could not create an account.')

    if (data.session?.user) {
      setStudent(studentFromUser(data.session.user))
      return { needsEmailConfirmation: false }
    }

    return { needsEmailConfirmation: true }
  }, [applyDemoLogin])

  const resetPassword = useCallback(async (email: string) => {
    if (isDemoAuth) return

    const tamuEmail = requireTamuEmail(email)
    const { error } = await getSupabase().auth.resetPasswordForEmail(tamuEmail, {
      redirectTo: authRedirectTo(),
    })
    if (error) throw mapAuthError(error, 'Could not send a password reset email.')
  }, [])

  const logout = useCallback(async () => {
    if (isDemoAuth) {
      setStudent(null)
      return
    }

    const { error } = await getSupabase().auth.signOut()
    if (error) throw mapAuthError(error, 'Could not sign out.')
    setStudent(null)
  }, [])

  const value = useMemo<AuthState>(
    () => ({
      student,
      isAuthenticated: !!student,
      isLoading,
      isDemoAuth,
      login,
      logout,
      signIn,
      signUp,
      resetPassword,
    }),
    [student, isLoading, login, logout, signIn, signUp, resetPassword],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
