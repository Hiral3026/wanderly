import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, CalendarDays, Users, Minus, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
export default function SearchPanel() {
  const [q, setQ] = useState(''), [date, setDate] = useState(''), [n, setN] = useState(2), nav = useNavigate()
  const submit = e => { e.preventDefault(); const p = new URLSearchParams(); if (q.trim()) p.set('q', q.trim()); if (date) p.set('date', date); p.set('guests', n); nav(`/destinations?${p}`) }
  return (
    <motion.form className="search" onSubmit={submit} role="search" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9, duration: .8 }}>
      <label className="search__f"><MapPin size={20} /><span><b>Destination</b><input value={q} onChange={e => setQ(e.target.value)} placeholder="Where do you want to go?" list="dests" /></span></label>
      <datalist id="dests">{['Bali', 'Santorini', 'Kyoto', 'Swiss Alps', 'Amalfi Coast', 'Cappadocia'].map(d => <option key={d} value={d} />)}</datalist>
      <label className="search__f"><CalendarDays size={20} /><span><b>Check-in Date</b><input type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={e => setDate(e.target.value)} /></span></label>
      <div className="search__f"><Users size={20} /><span><b>Travellers</b>
        <span className="counter"><button type="button" aria-label="Fewer travellers" onClick={() => setN(v => Math.max(1, v - 1))}><Minus size={14} /></button>
          <output aria-live="polite">{n} {n === 1 ? 'Traveller' : 'Travellers'}</output>
          <button type="button" aria-label="More travellers" onClick={() => setN(v => Math.min(12, v + 1))}><Plus size={14} /></button></span></span></div>
      <button className="btn btn--primary" type="submit">Search Trips</button>
    </motion.form>
  )
}
