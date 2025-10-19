import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'
import { api } from '../api/client'
import { useCartStore } from '../store/useCartStore'
import PublicShell from '../components/PublicShell'
import { fadeIn, slideUp } from '../animations/variants'
import { formatINR } from '../utils/currency'

export default function MenuItemPage(){
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [err, setErr] = useState('')
  const add = useCartStore((s)=>s.add)

  useEffect(()=>{
    api.get('/api/menu').then(r=>{
      const found = r.data.find(x=> String(x.id) === String(id))
      if (!found) setErr('Item not found')
      setItem(found || null)
    }).catch(()=> setErr('Failed to load item'))
  },[id])

  return (
    <PublicShell>
      {err && <motion.div variants={fadeIn(0)} className="p-4 text-red-600">{err}</motion.div>}
      {!err && !item && <motion.div variants={fadeIn(0)} className="p-4">Loading…</motion.div>}
      {item && (
        <motion.div variants={fadeIn(0)} initial="hidden" animate="visible" className="mx-auto max-w-sm p-4 space-y-3">
          <div className="overflow-hidden rounded-xl border border-amber-200/60">
            {item.imageUrl ? (
              <img src={item.imageUrl} alt={item.name} className="aspect-video w-full object-cover" />
            ) : (
              <div className="aspect-video w-full bg-gradient-to-br from-amber-100 to-stone-100" />
            )}
          </div>
          <motion.h1 variants={slideUp(0)} className="text-xl font-semibold">{item.name}</motion.h1>
          <motion.div variants={slideUp(0.05)} className="text-amber-800/80">{item.category || 'General'} • {item.quantity} left</motion.div>
          <motion.div variants={slideUp(0.07)} className="text-lg font-semibold">{formatINR(item.price || 0)}</motion.div>
          <motion.button
            variants={slideUp(0.1)}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded bg-amber-700 px-4 py-3 text-white"
            onClick={()=>add({ id: item.id, name: item.name, price: item.price })}
          >Add to Cart</motion.button>
        </motion.div>
      )}
    </PublicShell>
  )
}
