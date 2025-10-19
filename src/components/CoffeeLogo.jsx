import { motion } from 'framer-motion'

export default function CoffeeLogo({ className = 'w-20 h-20' }) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={`${className} text-amber-800`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Cup */}
      <motion.path
        d="M12 22h28a0 0 0 0 1 0 0v10a12 12 0 0 1-12 12H24A12 12 0 0 1 12 32V22a0 0 0 0 1 0 0z"
        fill="currentColor"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
      {/* Handle */}
      <motion.path
        d="M40 24h6a6 6 0 1 1 0 12h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
      />
      {/* Steam */}
      <motion.path
        d="M20 14c2-2 2-4 0-6M28 14c2-2 2-4 0-6M36 14c2-2 2-4 0-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: [0, 1, 0], y: [-2, -6, -10] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}
