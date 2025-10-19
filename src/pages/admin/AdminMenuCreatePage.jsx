import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../../api/client'

export default function AdminMenuCreatePage(){
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [category, setCategory] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')
  const [categories, setCategories] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{ api.get('/api/categories').then(r=> setCategories(r.data)).catch(()=>{}) },[])

  const onSubmit = async (e)=>{
    e.preventDefault()
    setError('')
    try{
      await api.post('/api/menu', { name, price: Number(price), quantity: Number(quantity), category, imageUrl })
      navigate('/admin/menu')
    }catch(err){ setError(err?.response?.data?.message || 'Failed to create item') }
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-semibold mb-3">New Menu Item</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full border rounded px-3 py-2" value={name} onChange={e=>setName(e.target.value)} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Price</label>
            <input type="number" step="0.01" className="w-full border rounded px-3 py-2" value={price} onChange={e=>setPrice(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Quantity</label>
            <input type="number" className="w-full border rounded px-3 py-2" value={quantity} onChange={e=>setQuantity(e.target.value)} required />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="block text-sm mb-1">Category</label>
            <Link to="/admin/categories" className="text-xs text-blue-600">Manage categories</Link>
          </div>
          <select className="w-full border rounded px-3 py-2" value={category} onChange={e=>setCategory(e.target.value)}>
            <option value="">None</option>
            {categories.map(c=> <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">Image URL</label>
          <input className="w-full border rounded px-3 py-2" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} placeholder="https://…" />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="bg-blue-600 text-white rounded px-4 py-2">Create</button>
      </form>
    </div>
  )
}
