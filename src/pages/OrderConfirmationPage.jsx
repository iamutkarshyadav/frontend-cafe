import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PublicShell from '../components/PublicShell'
import { fadeIn, slideUp } from '../animations/variants'

export default function OrderConfirmationPage(){
  const { id } = useParams()
  return (
    <PublicShell>
      <div className="max-w-sm mx-auto p-4 text-center space-y-3">
        <motion.h1 variants={slideUp(0)} initial="hidden" animate="visible" className="text-2xl font-semibold">Order Confirmed</motion.h1>
        <motion.p variants={fadeIn(0.1)} initial="hidden" animate="visible" className="text-amber-800/80">Your order ID is <span className="font-mono">{id}</span>.</motion.p>
        <motion.div variants={slideUp(0.15)} initial="hidden" animate="visible">
          <Link to="/menu" className="inline-block rounded bg-amber-700 px-4 py-2 text-white" aria-label="Back to menu">Back to Menu</Link>
        </motion.div>
      </div>
    </PublicShell>
  )
}
