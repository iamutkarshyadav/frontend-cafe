import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import CoffeeLogo from '../components/CoffeeLogo'
import SplashScreen from '../components/SplashScreen'
import { fadeIn, slideUp, staggerContainer } from '../animations/variants'

export default function LandingPage(){
  const [showSplash, setShowSplash] = useState(true)
  useEffect(() => {
    const t = setTimeout(()=>setShowSplash(false), 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative min-h-dvh isolate bg-gradient-to-b from-amber-50 to-stone-100 text-amber-900">
      {/* Texture overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(closest-side,_rgba(0,0,0,0.06),_transparent_80%)] [background-size:12px_12px]" aria-hidden="true" />

      {showSplash && <SplashScreen />}

      <motion.main
        variants={staggerContainer(0.14, 0.2)}
        initial="hidden"
        animate="visible"
        className="mx-auto flex min-h-dvh max-w-lg flex-col items-center justify-center px-5 py-8 text-center"
      >
        <motion.div variants={fadeIn(0)}>
          <CoffeeLogo className="h-24 w-24" />
        </motion.div>

        <motion.h1 variants={slideUp(0.1)} className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          Welcome to 7th Haven
        </motion.h1>
        <motion.p variants={slideUp(0.2)} className="mt-3 max-w-md text-base text-amber-800/80">
          Sip. Relax. Repeat. A cozy stop crafted with warm roasts, soothing rhythms, and modern simplicity.
        </motion.p>

        <motion.div variants={slideUp(0.3)} className="mt-8 w-full max-w-sm">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/menu"
              className="block w-full rounded-lg bg-amber-700 px-5 py-3 text-center font-medium text-amber-50 shadow-sm transition-colors hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:ring-offset-2 focus:ring-offset-amber-100"
              aria-label="Browse menu"
            >
              Browse Menu
            </Link>
          </motion.div>
        </motion.div>

        {/* Subtle secondary action */}
        <motion.div variants={slideUp(0.4)} className="mt-4 text-sm text-amber-800/70">
          Freshly brewed daily — crafted with care.
        </motion.div>

        <motion.footer variants={fadeIn(0.5)} className="absolute bottom-4 inset-x-0 mx-auto max-w-lg px-5">
          <div className="flex items-center justify-between text-xs text-amber-800/70">
            <span>© {new Date().getFullYear()} 7th Haven</span>
            <a href="mailto:hello@brewhaven.cafe" className="hover:underline">Contact</a>
          </div>
        </motion.footer>
      </motion.main>
    </div>
  )
}
