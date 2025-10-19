import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api/client'
import { formatINR } from '../../utils/currency'

const statuses = ['pending','preparing','ready','delivered']

export default function AdminOrdersListPage(){
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const load = ()=> api.get('/api/orders').then(r=> setOrders(r.data)).catch(e=> setError(e?.response?.data?.message || 'Failed to load orders'))
  useEffect(()=>{ load() },[])

  const setStatus = async (id, status)=>{
    try{ await api.patch(`/api/orders/${id}/status`, { status }); load() }catch(e){ alert(e?.response?.data?.message || 'Failed to update status') }
  }

  const filtered = useMemo(()=>{
    const q = query.trim().toLowerCase()
    return orders.filter(o=>{
      const matchesName = q ? String(o.customerName||'').toLowerCase().includes(q) : true
      const matchesStatus = statusFilter ? o.status === statusFilter : true
      return matchesName && matchesStatus
    })
  },[orders, query, statusFilter])

  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Orders</h1>
      {error && <div className="text-red-600">{error}</div>}

      <div className="flex flex-wrap items-center gap-2">
        <input placeholder="Search by customer" className="w-48 rounded border px-3 py-2" value={query} onChange={e=>setQuery(e.target.value)} />
        <select className="rounded border px-3 py-2" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {statuses.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map(o=> (
          <div key={o.id} className="border rounded p-3">
            <div className="flex items-center justify-between">
              <Link to={`/admin/orders/${o.id}`} className="font-medium">Order #{o.id}</Link>
              <div className="text-right text-sm text-gray-600">
                <div className="font-medium">{o.customerName || '—'}</div>
                <div>Table {o.tableNumber}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-700">
              <div className="truncate">{o.items.map(i=>`${i.name} x${i.quantity}`).join(', ')}</div>
              <div className="ml-3 shrink-0 font-medium">{formatINR(o.total||0)}</div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <span className="text-sm">Status:</span>
              <select value={o.status} onChange={(e)=>setStatus(o.id, e.target.value)} className="border rounded px-2 py-1">
                {statuses.map(s=> <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        ))}
        {filtered.length===0 && <div className="text-sm text-gray-600">No orders match your filters.</div>}
      </div>
    </div>
  )
}
