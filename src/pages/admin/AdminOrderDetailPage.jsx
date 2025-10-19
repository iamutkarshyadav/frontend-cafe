import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../../api/client'
import { formatINR } from '../../utils/currency'

export default function AdminOrderDetailPage(){
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(()=>{
    api.get('/api/orders').then(r=>{
      const found = r.data.find(x=> String(x.id) === String(id))
      setOrder(found || null)
      if(!found) setError('Order not found')
    }).catch(()=> setError('Failed to load order'))
  },[id])

  if (error) return <div className="text-red-600">{error}</div>
  if (!order) return <div>Loading…</div>

  return (
    <div className="space-y-2">
      <h1 className="text-xl font-semibold">Order #{order.id}</h1>
      <div className="text-sm text-gray-700">Customer: {order.customerName || '—'}</div>
      <div>Table {order.tableNumber}</div>
      <div className="text-sm text-gray-700">Status: {order.status}</div>
      <ul className="list-disc pl-6">
        {order.items.map((i,idx)=> <li key={idx}>{i.name} x{i.quantity} — {formatINR(i.price*i.quantity)}</li>)}
      </ul>
      <div className="font-medium">Total {formatINR(order.total||0)}</div>
    </div>
  )
}
