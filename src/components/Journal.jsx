import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import Reveal from './Reveal'
import Img from './Img'
import { journal } from '../data/destinations'
export default function Journal() {
  const [open, setOpen] = useState(null)
  return (
    <section id="journal" className="section wrap">
      <div className="head"><Reveal><p className="label">THE WANDERLY JOURNAL</p><h2>Stories worth <b>travelling for.</b></h2></Reveal></div>
      <div className="journal">
        {journal.map((a, i) => (
          <Reveal as="article" key={a.title} delay={i * .1} className="article">
            <div className="article__img"><Img src={a.img} alt={a.title} /></div>
            <p className="article__meta">{a.cat} &nbsp;•&nbsp; {a.time}</p>
            <h3>{a.title}</h3><p>{a.text}</p>
            {open === i && <p className="demo-note">Full articles are coming soon — this is a frontend demo.</p>}
            <button className="link" onClick={() => setOpen(open === i ? null : i)}>Read Article <ArrowRight size={14} /></button>
          </Reveal>))}
      </div>
    </section>
  )
}
