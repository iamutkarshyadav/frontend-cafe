import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { formatINR } from '../../utils/currency'

export default function AdminAnalyticsPage(){
  const [earn, setEarn] = useState({ totalEarnings: 0, completedOrders: 0 })
  const [popular, setPopular] = useState([])
  const [error, setError] = useState('')

  useEffect(()=>{
    api.get('/api/analytics/earnings').then(r=> setEarn(r.data)).catch(e=> setError(e?.response?.data?.message || 'Failed to load earnings'))
    api.get('/api/analytics/popular').then(r=> setPopular(r.data)).catch(()=>{})
  },[])

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Analytics</h1>
      {error && <div className="text-red-600">{error}</div>}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="border rounded p-4">
          <div className="text-sm text-gray-600">Total Earnings</div>
          <div className="text-2xl font-semibold">{formatINR(earn.totalEarnings)}</div>
        </div>
        <div className="border rounded p-4">
          <div className="text-sm text-gray-600">Completed Orders</div>
          <div className="text-2xl font-semibold">{earn.completedOrders}</div>
        </div>
      </div>
      <div className="border rounded p-4">
        <div className="mb-2 font-medium">Popular Items</div>
        <div style={{width:'100%', height:300}}>
          <ResponsiveContainer>
            <BarChart data={popular} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide={popular.length>6} interval={0} angle={-15} textAnchor="end" height={popular.length>6?40:30} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="sold" fill="#2563eb" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
