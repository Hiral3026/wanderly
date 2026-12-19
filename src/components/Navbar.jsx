import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Compass, Search, Menu, X, ArrowUpRight } from 'lucide-react'
const links = [['/', 'Home'], ['/destinations', 'Destinations'], ['/#experiences', 'Experiences'], ['/#journal', 'Journal'], ['/#about', 'About']]
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false), [open, setOpen] = useState(false), [searching, setSearching] = useState(false), [q, setQ] = useState('')
  const loc = useLocation(), nav = useNavigate()
  const overHero = loc.pathname === '/' && !scrolled
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => { setOpen(false); setSearching(false) }, [loc.pathname, loc.hash])
  const go = e => { e.preventDefault(); nav(`/destinations?q=${encodeURIComponent(q)}`); setQ('') }
  return (
    <header className={`nav ${overHero ? 'nav--clear' : 'nav--solid'}`}>
      <div className="nav__in">
        <Link to="/" className="logo" aria-label="Wanderly home"><Compass size={26} strokeWidth={1.4} /><span>WANDERLY</span></Link>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {links.map(([to, l]) => to.includes('#')
            ? <a key={l} href={to} onClick={() => { setOpen(false); if (loc.pathname !== '/') nav(to) }}>{l}</a>
            : <NavLink key={l} to={to} end={to === '/'} className={({ isActive }) => isActive && !loc.hash ? 'active' : ''}>{l}</NavLink>)}
          <Link to="/destinations" className="btn btn--primary nav__cta-m">Explore Trips</Link>
        </nav>
        <div className="nav__right">
          {searching && <form onSubmit={go} className="nav__search"><input autoFocus aria-label="Search destinations" value={q} onChange={e => setQ(e.target.value)} placeholder="Search destinations" /></form>}
          <button className="icon-btn" aria-label="Search" onClick={() => setSearching(s => !s)}><Search size={19} /></button>
          <Link to="/destinations" className="btn btn--primary nav__cta">Explore Trips <ArrowUpRight size={14} /></Link>
          <button className="icon-btn nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
    </header>
  )
}
