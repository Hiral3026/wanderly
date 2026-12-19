import { Link } from 'react-router-dom'
import { CalendarDays, Star, Flower2 } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import Img from './Img'
import { kyotoWide } from '../data/destinations'
export default function FeaturedDestination() {
  return (
    <section className="section wrap feature">
      <Reveal className="feature__img"><Img src={kyotoWide} alt="Autumn maples framing a pagoda in Kyoto" /></Reveal>
      <Reveal delay={.1} className="feature__txt">
        <motion.span className="feature__no" aria-hidden animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}>01</motion.span>
        <p className="label">DESTINATION SPOTLIGHT</p>
        <h2>Discover the beauty of <b>Kyoto.</b></h2>
        <p>Step into a world of timeless traditions, peaceful gardens, historic temples and unforgettable cultural experiences.</p>
        <ul className="facts">
          <li><CalendarDays size={20} /><div><b>Best time to visit</b><span>Mar – May, Oct – Nov</span></div></li>
          <li><Star size={20} /><div><b>Popular attractions</b><span>Fushimi Inari, Kinkaku-ji, Arashiyama</span></div></li>
          <li><Flower2 size={20} /><div><b>Cultural experiences</b><span>Tea ceremony, kimono, local cuisine</span></div></li>
        </ul>
        <Link to="/destinations/kyoto" className="btn btn--primary">Explore Kyoto</Link>
      </Reveal>
    </section>
  )
}
