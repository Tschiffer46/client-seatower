import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Nav, Footer } from './components/Layout'
import { ALIASES } from './routes'
import Valkommen from './pages/Valkommen'
import OmHuset from './pages/OmHuset'
import Nyheter from './pages/Nyheter'
import Bilder from './pages/Bilder'
import Film from './pages/Film'
import Kontakt from './pages/Kontakt'
import English from './pages/English'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <a
        href="#innehall"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-navy focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Hoppa till innehållet
      </a>
      <div className="min-h-screen flex flex-col">
        <Nav />
        <main id="innehall" className="flex-1">
          <Routes>
            <Route path="/" element={<Valkommen />} />
            <Route path="/om-huset" element={<OmHuset />} />
            <Route path="/nyheter" element={<Nyheter />} />
            <Route path="/bilder" element={<Bilder />} />
            <Route path="/film" element={<Film />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/english" element={<English />} />
            {Object.entries(ALIASES).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
