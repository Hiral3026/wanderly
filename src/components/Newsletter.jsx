import { useState } from 'react'
import { Mail, ArrowRight } from 'lucide-react'
export default function Newsletter() {
  const [email, setEmail] = useState(''), [state, setState] = useState(null)
  const submit = e => {
    e.preventDefault()
    if (!email.trim()) return setState({ ok: false, m: 'Enter your email address.' })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setState({ ok: false, m: 'That email doesn\u2019t look right. Check it and try again.' })
    setState({ ok: true, m: 'Subscribed (demo) — no email was sent or stored.' }); setEmail('')
  }
  return (
    <section className="news"><div className="wrap news__in">
      <h2><em>Your next adventure starts here.</em></h2>
      <div>
        <p>Get travel inspiration, destination guides and beautiful places delivered straight to your inbox.</p>
        <form onSubmit={submit} noValidate>
          <label className="news__f"><Mail size={16} /><span className="sr">Email address</span>
            <input type="email" value={email} onChange={e => { setEmail(e.target.value); setState(null) }} placeholder="Enter your email address" aria-invalid={state?.ok === false} aria-describedby="news-msg" /></label>
          <button className="btn btn--light" type="submit">Subscribe <ArrowRight size={14} /></button>
        </form>
        <p id="news-msg" role="status" className={`news__msg ${state ? (state.ok ? 'ok' : 'err') : ''}`}>{state?.m}</p>
      </div>
    </div></section>
  )
}
