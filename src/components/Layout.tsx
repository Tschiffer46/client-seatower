import { NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { sajt } from '../content/sajt'

const links = [
  { to: '/', label: 'Välkommen' },
  { to: '/om-huset', label: 'Om huset' },
  { to: '/nyheter', label: 'Nyheter' },
  { to: '/bilder', label: 'Bilder' },
  { to: '/film', label: 'Film' },
  { to: '/kontakt', label: 'Kontakt' },
]

export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path d="M11 25V8h10v17" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 12h4M14 16h4M14 20h4" stroke="#fff" strokeWidth="1.6" />
      <path d="M5 26c3-1.6 5-1.6 7.5 0s5 1.6 7.5 0 5-1.6 7 0" fill="none" stroke="#7dd3fc" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <nav aria-label="Huvudmeny" className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo className="w-8 h-8 text-navy" />
          <span className="leading-tight">
            <span className="block text-navy font-bold tracking-tight">Havstornet</span>
            <span className="block text-slate-500 text-xs">Brf i Rydebäck</span>
          </span>
        </Link>

        <div className="hidden md:flex gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-[15px] font-medium transition-colors ${
                  isActive ? 'text-navy bg-sky-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <button
          className="md:hidden text-slate-700 p-2 -mr-2"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobilmeny"
          aria-label={open ? 'Stäng menyn' : 'Öppna menyn'}
        >
          <svg width="24" height="24" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobilmeny" className="md:hidden border-t border-slate-100 bg-white">
          {[...links, { to: '/english', label: 'In English' }].map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `block px-4 py-3.5 text-base font-medium border-b border-slate-100 ${
                  isActive ? 'text-navy bg-sky-50' : 'text-slate-700'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy text-slate-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-3 text-[15px]">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Logo className="w-8 h-8 text-white/10" />
            <span className="text-white font-semibold">{sajt.namn}</span>
          </div>
          <p>
            {sajt.adress}
            <br />
            {sajt.postadress}
          </p>
        </div>
        <div>
          <h2 className="text-white font-semibold mb-3">Kontakt</h2>
          <ul className="space-y-1.5">
            <li>
              <a href={sajt.kontaktformular} target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-2 hover:underline">
                Kontaktformulär
              </a>
            </li>
            <li>
              <a href={sajt.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-2 hover:underline">
                Instagram
              </a>
            </li>
            <li>
              <Link to="/english" className="hover:text-white underline-offset-2 hover:underline">
                In English
              </Link>
            </li>
          </ul>
        </div>
        <p className="text-slate-400 text-sm sm:text-right">
          Hemsidan drivs ideellt av en av de boende familjerna sedan 2009.
          <br />© {new Date().getFullYear()} {sajt.namn}
        </p>
      </div>
    </footer>
  )
}

export function PageHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="mb-10">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-navy mb-3">{title}</h1>
      {lead && <p className="text-lg text-slate-600 max-w-2xl">{lead}</p>}
    </header>
  )
}

export function External({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (öppnas i ny flik)</span>
    </a>
  )
}
