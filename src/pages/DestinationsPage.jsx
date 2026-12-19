import { useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import DestinationCard from '../components/DestinationCard'
import { destinations } from '../data/destinations'
import { experiences } from '../data/experiences'
export default function DestinationsPage() {
  const [sp, setSp] = useSearchParams(), q = sp.get('q') || '', cat = sp.get('cat') || ''
  const list = useMemo(() => destinations.filter(d => (!cat || d.cats.includes(cat)) && (!q || `${d.name} ${d.country}`.toLowerCase().includes(q.toLowerCase()))), [q, cat])
  const set = (k, v) => { const p = new URLSearchParams(sp); v ? p.set(k, v) : p.delete(k); setSp(p) }
  const keep = sp.toString() ? `?${['date', 'guests'].filter(k => sp.get(k)).map(k => `${k}=${sp.get(k)}`).join('&')}` : ''
  return (
    <main className="page wrap">
      <p className="label">DESTINATIONS</p><h1 className="page__t">Find your place.</h1>
      <div className="filters">
        <input aria-label="Search destinations" value={q} onChange={e => set('q', e.target.value)} placeholder="Search by name or country" />
        <div className="chips" role="group" aria-label="Filter by experience">
          <button className={!cat ? 'on' : ''} onClick={() => set('cat', '')}>All</button>
          {experiences.map(e => <button key={e.key} className={cat === e.key ? 'on' : ''} onClick={() => set('cat', e.key)}>{e.title}</button>)}
        </div>
      </div>
      <p className="note">{list.length} {list.length === 1 ? 'destination' : 'destinations'} · prices are illustrative</p>
      {list.length ? <div className="grid3">{list.map(d => <DestinationCard key={d.slug} d={{ ...d, size: 'small' }} />)}</div>
        : <div className="empty"><p>No destinations match your search. Try a different name or clear the filters.</p><button className="btn btn--outline" onClick={() => setSp({})}>Clear filters</button></div>}
      <span hidden>{keep}</span>
    </main>
  )
}
