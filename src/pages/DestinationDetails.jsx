import { useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { Minus, Plus, ArrowLeft } from 'lucide-react'
import Img from '../components/Img'
import { destinations } from '../data/destinations'
export default function DestinationDetails() {
  const { slug } = useParams(), [sp] = useSearchParams(), d = destinations.find(x => x.slug === slug)
  const [date, setDate] = useState(sp.get('date') || ''), [nights, setNights] = useState(5), [n, setN] = useState(Math.min(12, Math.max(1, +sp.get('guests') || 2))), [done, setDone] = useState(false)
  if (!d) return <main className="page wrap"><h1 className="page__t">Destination not found</h1><Link className="btn btn--primary" to="/destinations">Browse destinations</Link></main>
  const base = d.price, total = Math.round(base * n * (1 + (nights - 5) * .12))
  return (
    <main className="detail">
      <div className="detail__hero"><Img eager src={d.img.replace('w=1400', 'w=2000')} alt={`${d.name}, ${d.country}`} /><div className="hero__shade" />
        <div className="wrap"><Link to="/destinations" className="back"><ArrowLeft size={15} /> All destinations</Link><p className="label label--light">{d.country.toUpperCase()}</p><h1>{d.name}</h1></div></div>
      <div className="wrap detail__grid">
        <div><p className="lead">{d.blurb}</p>
          <h3>Highlights</h3><ul className="hl">{d.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          <h3>Best time to visit</h3><p>{d.best}</p></div>
        <aside className="book" aria-label="Trip planner demo">
          <p className="label">TRIP PLANNER — DEMO</p><h3>Plan your trip</h3>
          <label>Travel date<input type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={e => { setDate(e.target.value); setDone(false) }} /></label>
          <div className="row"><span>Nights</span><span className="counter"><button aria-label="Fewer nights" onClick={() => setNights(v => Math.max(2, v - 1))}><Minus size={14} /></button><output>{nights}</output><button aria-label="More nights" onClick={() => setNights(v => Math.min(21, v + 1))}><Plus size={14} /></button></span></div>
          <div className="row"><span>Travellers</span><span className="counter"><button aria-label="Fewer travellers" onClick={() => setN(v => Math.max(1, v - 1))}><Minus size={14} /></button><output>{n}</output><button aria-label="More travellers" onClick={() => setN(v => Math.min(12, v + 1))}><Plus size={14} /></button></span></div>
          <dl className="sum"><dt>Destination</dt><dd>{d.name}, {d.country}</dd><dt>Dates</dt><dd>{date ? `${date} · ${nights} nights` : 'Not selected'}</dd><dt>Estimated total</dt><dd><b>${total.toLocaleString()}</b></dd></dl>
          <button className="btn btn--primary btn--full" disabled={!date} onClick={() => setDone(true)}>Review trip</button>
          <p className="demo-note" role="status">{done ? `Trip summary ready: ${n} traveller(s), ${nights} nights in ${d.name} from ${date}. This is a demonstration — nothing has been booked or charged.` : 'Demonstration only. Estimates are illustrative; no payment or reservation is made.'}</p>
        </aside>
      </div>
    </main>
  )
}
