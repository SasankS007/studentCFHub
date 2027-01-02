import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import { navItems } from './nav'
import { useAuth } from '../auth/AuthContext'

export default function InnerNavbar() {
  const { student, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-maroon text-white">
      <div className="mx-auto flex h-[4.25rem] max-w-content items-center justify-between gap-6 px-4 md:px-6">
        <NavLink to="/" className="flex items-center" onClick={() => setMobileOpen(false)}>
          <Logo />
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `border-b pb-1 text-[0.95rem] transition-colors ${
                  isActive
                    ? 'border-white text-white'
                    : 'border-transparent text-white/80 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="text-sm text-white/80">{student?.name ?? 'Student'}</span>
          <button
            onClick={logout}
            className="rounded-sm bg-white px-3.5 py-1.5 text-sm font-medium text-maroon hover:bg-cream"
          >
            Sign out
          </button>
        </div>

        <button
          className="rounded-sm p-2 text-white lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-white/15 bg-maroon px-4 py-3 lg:hidden">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `border-b border-white/10 py-2.5 text-sm ${
                    isActive ? 'text-white' : 'text-white/75'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between pt-2">
            <span className="text-sm text-white/80">{student?.name ?? 'Student'}</span>
            <button
              onClick={() => {
                setMobileOpen(false)
                logout()
              }}
              className="text-sm text-white"
            >
              Sign out
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
