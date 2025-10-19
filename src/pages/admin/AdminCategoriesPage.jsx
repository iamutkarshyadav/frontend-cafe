import { useEffect, useState } from 'react'
import { api } from '../../api/client'

export default function AdminCategoriesPage(){
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const load = ()=> api.get('/api/categories').then(r=> setCategories(r.data)).catch(e=> setError(e?.response?.data?.message || 'Failed to load categories'))
  useEffect(()=>{ load() },[])

  const onAdd = async (e)=>{
    e.preventDefault()
    setError('')
    try{
      await api.post('/api/categories', { name })
      setName('')
      load()
    }catch(err){ setError(err?.response?.data?.message || 'Failed to create category') }
  }

  const onDelete = async(id)=>{
    if(!confirm('Delete this category?')) return
    try{
      await api.delete(`/api/categories/${id}`)
      load()
    }catch(e){ alert(e?.response?.data?.message || 'Failed to delete') }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Categories</h1>
      <form onSubmit={onAdd} className="flex gap-2">
        <input className="flex-1 border rounded px-3 py-2" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Beverages" required />
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Add</button>
      </form>
      {error && <div className="text-red-600">{error}</div>}
      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {categories.map(c=> (
          <div key={c.id} className="flex items-center justify-between rounded border p-3">
            <div className="font-medium">{c.name}</div>
            <button onClick={()=>onDelete(c.id)} className="rounded border px-3 py-1 text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
