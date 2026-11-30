import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

interface Student {
  name: string
  email: string
  major: string
  classYear: string
}

interface AuthState {
  student: Student | null
  isAuthenticated: boolean
  login: (email: string) => void
  logout: () => void
}

const STORAGE_KEY = 'scfh.student'

const AuthContext = createContext<AuthState | undefined>(undefined)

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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Student) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (student) localStorage.setItem(STORAGE_KEY, JSON.stringify(student))
    else localStorage.removeItem(STORAGE_KEY)
  }, [student])

  const value = useMemo<AuthState>(
    () => ({
      student,
      isAuthenticated: !!student,
      // Mock login: no real credential check. Any email signs you in.
      login: (email: string) =>
        setStudent({
          name: nameFromEmail(email),
          email,
          major: 'Computer Engineering',
          classYear: 'Junior',
        }),
      logout: () => setStudent(null),
    }),
    [student],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
