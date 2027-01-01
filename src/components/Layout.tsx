import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import InnerNavbar from './InnerNavbar'
import Logo from './Logo'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    if (!isHome) window.scrollTo(0, 0)
  }, [pathname, isHome])

  if (isHome) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="border-t border-black/5 bg-maroon-deep text-cream/70">
          <div className="mx-auto flex max-w-content flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="flex items-center gap-3">
              <Logo />
              <div className="text-sm">
                <p className="font-serif text-cream">Student Career Fair Hub</p>
                <p className="text-cream/60">SEC Career Fair &middot; Texas A&amp;M Engineering</p>
              </div>
            </div>
            <p className="text-xs text-cream/50">
              Prototype &middot; Demo content for design review. Not an official university site.
            </p>
          </div>
        </footer>
      </div>
    )
  }

  return (
    <div className="fair-site flex min-h-screen flex-col bg-white text-[#1c1c1c]">
      <InnerNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="mt-auto border-t border-black/10 bg-white">
        <div className="mx-auto flex max-w-content flex-col gap-2 px-4 py-8 text-sm text-[#5c5c5c] md:flex-row md:items-center md:justify-between md:px-6">
          <p>SEC Career Fair · Texas A&amp;M Engineering</p>
          <p>February 3–4, 2027 · Legends Event Center, Bryan</p>
        </div>
      </footer>
    </div>
  )
}
