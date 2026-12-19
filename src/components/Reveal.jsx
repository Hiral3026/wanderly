import { motion } from 'framer-motion'
export default function Reveal({ children, delay = 0, as = 'div', className = '' }) {
  const M = motion[as]
  return <M className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</M>
}
