import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import SearchPanel from './SearchPanel'
import Img from './Img'
import { destinations } from '../data/destinations'
const up = d => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: .8, ease: [.22, 1, .36, 1] } })
export default function Hero() {
  return (
    <section className="hero">
      <motion.div className="hero__bg" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2 }}><Img eager src={destinations[1].img.replace('w=1400', 'w=2000')} alt="Whitewashed domes above the Aegean Sea in Santorini" /></motion.div>
      <div className="hero__shade" />
      <div className="wrap hero__body">
        <motion.p className="label label--light" {...up(.2)}>DISCOVER SOMETHING EXTRAORDINARY</motion.p>
        <motion.h1 {...up(.35)}>Find your next<br /><em>great escape.</em></motion.h1>
        <motion.p className="hero__sub" {...up(.5)}>Explore extraordinary destinations, discover unforgettable experiences and create stories worth telling.</motion.p>
        <motion.div className="hero__btns" {...up(.65)}>
          <Link to="/destinations" className="btn btn--primary">Explore Destinations <ArrowRight size={15} /></Link>
          <a href="#experiences" className="btn btn--ghost">Discover Experiences</a>
        </motion.div>
      </div>
      <a href="#destinations" className="scroll-ind" aria-label="Scroll to destinations"><ChevronDown size={20} /></a>
      <div className="wrap hero__search"><SearchPanel /></div>
    </section>
  )
}
