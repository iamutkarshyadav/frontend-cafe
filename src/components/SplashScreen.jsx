import { motion } from 'framer-motion'
import CoffeeLogo from './CoffeeLogo'

export default function SplashScreen(){
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-amber-100 to-stone-100">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16,1,0.3,1] }}>
        <CoffeeLogo className="w-24 h-24" />
      </motion.div>
      <motion.div className="mt-4 text-amber-900 font-medium tracking-wide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
        Brewing your experience…
      </motion.div>
      <motion.div className="mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-amber-200">
        <motion.span
          className="block h-full w-1/3 rounded-full bg-amber-500"
          initial={{ x: '-100%' }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  )
}
