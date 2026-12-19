import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Img from './Img'
export default function DestinationCard({ d, className = '' }) {
  return (
    <Link to={`/destinations/${d.slug}`} className={`dcard dcard--${d.size} ${className}`} aria-label={`Explore ${d.name}, ${d.country}`}>
      <Img src={d.img} alt={`${d.name}, ${d.country}`} />
      <div className="dcard__txt">
        <h3>{d.name}</h3><p className="dcard__c">{d.country}</p><p className="dcard__d">{d.blurb}</p>
        <p className="dcard__p">From ${d.price.toLocaleString()}*</p>
      </div>
      <span className="dcard__go"><ArrowRight size={18} /></span>
    </Link>
  )
}
