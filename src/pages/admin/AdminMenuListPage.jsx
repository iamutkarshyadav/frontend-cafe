import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api/client'
import { formatINR } from '../../utils/currency'

export default function AdminMenuListPage(){
  const [items, setItems] = useState([])
  const [error, setError] = useState('')

  const load = ()=> api.get('/api/menu').then(r=> setItems(r.data)).catch(e=> setError(e?.response?.data?.message || 'Failed to load menu'))
  useEffect(()=>{ load() },[])

  const onDelete = async(id)=>{
    if(!confirm('Delete item?')) return
    try{
      await api.delete(`/api/menu/${id}`)
      load()
    }catch(e){ alert(e?.response?.data?.message || 'Failed to delete') }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Menu</h1>
        <Link to="/admin/menu/new" className="bg-blue-600 text-white rounded px-3 py-2">New Item</Link>
      </div>
      {error && <div className="text-red-600">{error}</div>}
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map(it=> (
          <div key={it.id} className="border rounded p-3 space-y-2">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded bg-gray-100">
                {it.imageUrl ? <img src={it.imageUrl} alt={it.name} className="h-full w-full object-cover" /> : null}
              </div>
              <div>
                <div className="font-medium">{it.name}</div>
                <div className="text-sm text-gray-600">{formatINR(it.price || 0)} • {it.quantity} left</div>
                <div className="text-xs text-gray-500">{it.category || 'General'}</div>
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Link to={`/admin/menu/${it.id}/edit`} className="px-3 py-1 border rounded">Edit</Link>
              <button onClick={()=>onDelete(it.id)} className="px-3 py-1 border rounded text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
