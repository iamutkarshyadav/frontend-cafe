import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../../api/client'

export default function AdminMenuEditPage(){
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  const [categories, setCategories] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    api.get('/api/menu').then(r=>{
      const found = r.data.find(x=> String(x.id) === String(id))
      setItem(found || null)
      if(!found) setError('Item not found')
    }).catch(()=> setError('Failed to load item'))
    api.get('/api/categories').then(r=> setCategories(r.data)).catch(()=>{})
  },[id])

  const onSubmit = async (e)=>{
    e.preventDefault()
    setError('')
    try{
      await api.patch(`/api/menu/${Number(id)}`, { name: item.name, price: Number(item.price), quantity: Number(item.quantity), category: item.category || '', imageUrl: item.imageUrl || '' })
      navigate('/admin/menu')
    }catch(err){ setError(err?.response?.data?.message || 'Failed to update item') }
  }

  if (!item) return <div>Loading…</div>

  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-semibold mb-3">Edit Menu Item</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full border rounded px-3 py-2" value={item.name} onChange={e=>setItem({...item, name: e.target.value})} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Price</label>
            <input type="number" step="0.01" className="w-full border rounded px-3 py-2" value={item.price} onChange={e=>setItem({...item, price: e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Quantity</label>
            <input type="number" className="w-full border rounded px-3 py-2" value={item.quantity} onChange={e=>setItem({...item, quantity: e.target.value})} required />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="block text-sm mb-1">Category</label>
            <Link to="/admin/categories" className="text-xs text-blue-600">Manage categories</Link>
          </div>
          <select className="w-full border rounded px-3 py-2" value={item.category || ''} onChange={e=>setItem({ ...item, category: e.target.value })}>
            <option value="">None</option>
            {categories.map(c=> <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Image URL</label>
          <input className="w-full border rounded px-3 py-2" value={item.imageUrl || ''} onChange={e=>setItem({ ...item, imageUrl: e.target.value })} />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="bg-blue-600 text-white rounded px-4 py-2">Save</button>
      </form>
    </div>
  )
}
