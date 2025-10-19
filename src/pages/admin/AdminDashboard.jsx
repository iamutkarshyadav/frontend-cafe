import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { formatINR } from '../../utils/currency'
import { Link } from 'react-router-dom'

export default function AdminDashboard(){
  const [stats, setStats] = useState({ totalEarnings: 0, completedOrders: 0 })
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')

  useEffect(()=>{
    api.get('/api/analytics/earnings').then(r=> setStats(r.data)).catch(e=> setError(e?.response?.data?.message || 'Failed to load stats'))
    api.get('/api/orders').then(r=> setOrders(r.data.slice(0,5))).catch(()=>{})
  },[])

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Overview</h1>
      {error && <div className="text-red-600">{error}</div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-600">Total Earnings</div>
          <div className="mt-1 text-2xl font-semibold">{formatINR(stats.totalEarnings)}</div>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-600">Completed Orders</div>
          <div className="mt-1 text-2xl font-semibold">{stats.completedOrders}</div>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-600">Pending Orders</div>
          <div className="mt-1 text-2xl font-semibold">{orders.filter(o=>o.status==='pending').length}</div>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <div className="font-medium">Recent Orders</div>
          <Link to="/admin/orders" className="text-sm text-blue-600">View all</Link>
        </div>
        <div className="divide-y">
          {orders.map(o=> (
            <div key={o.id} className="flex items-center justify-between py-2">
              <div>
                <div className="font-medium">#{o.id} • {o.customerName || '—'}</div>
                <div className="text-xs text-gray-600">Table {o.tableNumber} • {o.status}</div>
              </div>
              <div className="text-sm font-medium">{formatINR(o.total||0)}</div>
            </div>
          ))}
          {orders.length===0 && <div className="py-6 text-sm text-gray-600">No recent orders.</div>}
        </div>
      </div>
    </div>
  )
}
