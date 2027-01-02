/**
 * Email domains allowed to sign in.
 * Alumni or sister-campus domains can be added here later; keep
 * `supabase/tamu-email-allowlist.sql` in sync so the server-side check matches.
 */
export const TAMU_EMAIL_ALLOWLIST = ['tamu.edu'] as const

export const TAMU_EMAIL_REQUIRED_MESSAGE =
  'Use your Texas A&M email address (@tamu.edu).'

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

/** Domain after the last `@`, or null when the address is not usable. */
export function emailDomain(email: string): string | null {
  const normalized = normalizeEmail(email)
  const at = normalized.lastIndexOf('@')
  if (at <= 0 || at === normalized.length - 1) return null
  if (normalized.slice(0, at).includes('@')) return null
  return normalized.slice(at + 1)
}

/** True only for an exact allowlisted domain such as `netid@tamu.edu`. */
export function isAllowedTamuEmail(email: string): boolean {
  const domain = emailDomain(email)
  return (
    domain !== null &&
    (TAMU_EMAIL_ALLOWLIST as readonly string[]).includes(domain)
  )
}
