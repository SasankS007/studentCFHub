import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Logo from './Logo'

export default function Layout() {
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
