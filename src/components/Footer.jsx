import { Link } from 'react-router-dom'
import { Compass, Instagram, Facebook, ArrowUp } from 'lucide-react'
const Pin = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M10 20l2-9 1-4M9.5 11.5a3 3 0 105-3" /></svg>
export default function Footer() {
  return (
    <footer id="about" className="footer"><div className="wrap footer__in">
      <div><Link to="/" className="logo"><Compass size={24} strokeWidth={1.4} /><span>WANDERLY</span></Link>
        <p className="footer__d">Helping curious travellers discover extraordinary destinations and meaningful experiences.</p>
        <div className="social"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={18} /></a><a href="https://pinterest.com" aria-label="Pinterest"><Pin /></a><a href="https://facebook.com" aria-label="Facebook"><Facebook size={18} /></a></div></div>
      <nav aria-label="Explore"><h4>Explore</h4><Link to="/destinations">Destinations</Link><a href="/#experiences">Experiences</a><a href="/#journal">Journal</a><a href="#about">About Us</a></nav>
      <nav aria-label="Support"><h4>Support</h4>{['Contact', 'FAQs', 'Privacy Policy', 'Terms & Conditions'].map(t => <a key={t} href="#about" onClick={e => e.preventDefault()}>{t}</a>)}</nav>
      <div className="footer__r"><button className="icon-btn icon-btn--ring" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18} /></button>
        <p>© 2026 Wanderly. All rights reserved.</p></div>
    </div></footer>
  )
}
