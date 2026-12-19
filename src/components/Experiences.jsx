import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import Img from './Img'
import { experiences } from '../data/experiences'
export default function Experiences() {
  return (
    <section id="experiences" className="section section--sand">
      <div className="wrap">
        <Reveal className="head head--stack"><p className="label">TRAVEL YOUR WAY</p><h2>Every journey tells a <em>different story.</em></h2></Reveal>
        <div className="exp">
          {experiences.map((e, i) => (
            <Reveal key={e.key} delay={i * .08} className={`exp__item ${i % 2 ? 'exp__item--alt' : ''}`}>
              <Link to={`/destinations?cat=${e.key}`}>
                <div className="exp__img"><Img src={e.img} alt={`${e.title} inspiration`} /></div>
                <div className="exp__txt"><e.icon size={22} strokeWidth={1.4} /><h3>{e.title}</h3><p>{e.text}</p><span className="link">Explore <ArrowRight size={14} /></span></div>
              </Link>
            </Reveal>))}
        </div>
      </div>
    </section>
  )
}
