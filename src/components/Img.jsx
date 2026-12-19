import { useState } from 'react'
export default function Img({ src, alt, eager, className = '' }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className={`img-fallback ${className}`} role="img" aria-label={alt} />
  return <img className={className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setBad(true)} />
}
