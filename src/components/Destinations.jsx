import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import DestinationCard from './DestinationCard'
import Reveal from './Reveal'
import { destinations } from '../data/destinations'
export default function Destinations() {
  return (
    <section id="destinations" className="section wrap">
      <div className="head">
        <Reveal><p className="label">CURATED FOR YOU</p><h2>Explore the world.</h2></Reveal>
        <Reveal delay={.1}><p className="head__p">From peaceful coastlines to vibrant cities, discover places that inspire you to travel.</p></Reveal>
      </div>
      <div className="bento">
        {destinations.map((d, i) => <Reveal key={d.slug} delay={i * .08} className={`bento__${i}`}><DestinationCard d={d} /></Reveal>)}
      </div>
      <p className="note">*Starting prices are illustrative only and not live fares.</p>
      <div className="center"><Link to="/destinations" className="btn btn--outline">View All Destinations <ArrowRight size={14} /></Link></div>
    </section>
  )
}
