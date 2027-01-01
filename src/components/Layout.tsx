import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import InnerNavbar from './InnerNavbar'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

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
