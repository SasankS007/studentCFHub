import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import { navItems } from './nav'
import { useAuth } from '../auth/AuthContext'
import { LogoutIcon, UserIcon } from './icons'

export default function Navbar() {
  const { student, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'text-cream' : 'text-cream/70 hover:text-cream'
    }`

  return (
    <header className="sticky top-0 z-40 bg-maroon text-cream shadow-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-4 md:px-6">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <Logo withWordmark />
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {({ isActive }) => (
                <span className="flex items-center gap-1.5">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-0.5 rounded-full bg-cream" />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
            <UserIcon className="h-4 w-4 text-cream/80" />
            <span className="text-sm text-cream/90">{student?.name ?? 'Student'}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-cream/70 transition-colors hover:bg-white/10 hover:text-cream"
          >
            <LogoutIcon className="h-4 w-4" />
            Sign out
          </button>
        </div>

        <button
          className="rounded-lg p-2 text-cream lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-white/10 bg-maroon-dark px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm ${
                    isActive ? 'bg-white/10 text-cream' : 'text-cream/75'
                  }`
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-sm text-cream/80">{student?.name ?? 'Student'}</span>
            <button
              onClick={() => {
                setMobileOpen(false)
                logout()
              }}
              className="flex items-center gap-1.5 text-sm text-cream/75"
            >
              <LogoutIcon className="h-4 w-4" /> Sign out
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
