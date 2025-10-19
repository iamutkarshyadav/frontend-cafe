import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../../api/client'
import { useAuthStore } from '../../store/useAuthStore'

export default function AdminLoginPage(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const setToken = useAuthStore((s)=>s.setToken)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try{
      const res = await api.post('/api/auth/login', { username, password })
      setToken(res.data.token)
      navigate('/admin')
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="max-w-sm mx-auto p-4">
      <h1 className="text-xl font-semibold mb-4">Admin Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Username</label>
          <input className="w-full border rounded px-3 py-2" value={username} onChange={e=>setUsername(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input type="password" className="w-full border rounded px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="w-full bg-blue-600 text-white rounded py-2">Login</button>
      </form>
      <div className="text-sm text-gray-600 mt-3">No admin? <Link className="text-blue-600" to="/admin/register">Register</Link></div>
    </div>
  )
}
