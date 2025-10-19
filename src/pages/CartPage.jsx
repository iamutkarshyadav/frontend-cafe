import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/useCartStore'
import { api } from '../api/client'
import PublicShell from '../components/PublicShell'
import { fadeIn, slideUp, staggerContainer } from '../animations/variants'
import { formatINR } from '../utils/currency'

export default function CartPage(){
  const { items, setQty, remove, clear, total } = useCartStore()
  const [tableNumber, setTableNumber] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const onCheckout = async () => {
    setError('')
    const num = Number(tableNumber)
    const name = String(customerName || '').trim()
    if (!name){ setError('Enter customer name'); return }
    if (!Number.isInteger(num) || num <= 0){ setError('Enter a valid table number'); return }
    if (items.length === 0){ setError('Cart is empty'); return }
    setSubmitting(true)
    try{
      const payload = { customerName: name, tableNumber: num, items: items.map(i=>({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })) }
      const res = await api.post('/api/orders', payload)
      clear()
      navigate(`/order/confirmation/${res.data.order.id}`)
    }catch(e){
      setError(e?.response?.data?.message || 'Failed to place order')
    }finally{ setSubmitting(false) }
  }

  return (
    <PublicShell>
      <motion.div variants={staggerContainer(0.12, 0.1)} initial="hidden" animate="visible" className="max-w-sm mx-auto p-4 space-y-3">
        <motion.h1 variants={slideUp(0)} className="text-xl font-semibold mb-2">Your Cart</motion.h1>
        {items.length === 0 && <motion.div variants={fadeIn(0.05)} className="text-amber-800/80">No items yet.</motion.div>}
        {items.map((i, idx)=> (
          <motion.div key={i.id} variants={slideUp(0.06 + idx*0.02)} className="flex items-center justify-between rounded border border-amber-200/60 bg-amber-50/50 p-3 shadow-sm">
            <div>
              <div className="font-medium text-amber-900">{i.name}</div>
              <div className="text-sm text-amber-800/70">{formatINR(i.price)}</div>
            </div>
            <div className="flex items-center gap-2">
              <input aria-label={`Quantity for ${i.name}`} type="number" min="0" className="w-16 rounded border px-2 py-1" value={i.quantity} onChange={(e)=>setQty(i.id, e.target.value)} />
              <button className="text-red-600" onClick={()=>remove(i.id)} aria-label={`Remove ${i.name}`}>Remove</button>
            </div>
          </motion.div>
        ))}
        <motion.div variants={slideUp(0.1)} className="flex items-center justify-between font-medium">
          <span>Total</span>
          <span>{formatINR(total())}</span>
        </motion.div>
        <motion.div variants={slideUp(0.12)} className="space-y-2">
          <label className="block text-sm">Customer Name</label>
          <input type="text" className="w-full rounded border px-3 py-2" value={customerName} onChange={(e)=>setCustomerName(e.target.value)} placeholder="e.g. Aman" />
        </motion.div>
        <motion.div variants={slideUp(0.13)} className="space-y-2">
          <label className="block text-sm">Table Number</label>
          <input type="number" min="1" className="w-full rounded border px-3 py-2" value={tableNumber} onChange={(e)=>setTableNumber(e.target.value)} placeholder="e.g. 12" />
        </motion.div>
        {error && <motion.div variants={fadeIn(0.12)} className="text-sm text-red-600">{error}</motion.div>}
        <motion.button
          variants={slideUp(0.16)}
          disabled={submitting}
          onClick={onCheckout}
          className="w-full rounded bg-amber-700 py-3 text-white disabled:opacity-60"
          whileTap={{ scale: 0.98 }}
        >{submitting?'Placing…':'Place Order'}</motion.button>
      </motion.div>
    </PublicShell>
  )
}
