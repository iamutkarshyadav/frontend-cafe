import { motion } from 'framer-motion'
import { staggerContainer } from '../animations/variants'

export default function PublicShell({ children, contentClassName = '' }){
  return (
    <div className="relative min-h-dvh isolate bg-gradient-to-b from-amber-50 to-stone-100 text-amber-900">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(closest-side,_rgba(0,0,0,0.06),_transparent_80%)] [background-size:12px_12px]" aria-hidden="true" />
      <motion.main
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        animate="visible"
        className={`relative mx-auto min-h-dvh max-w-lg px-5 py-6 ${contentClassName}`}
      >
        {children}
      </motion.main>
    </div>
  )
}
