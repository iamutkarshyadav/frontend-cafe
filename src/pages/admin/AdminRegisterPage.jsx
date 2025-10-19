import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../../api/client'

export default function AdminRegisterPage(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    try{
      await api.post('/api/auth/register', { username, password })
      setSuccess('Registered successfully. You can login now.')
      setTimeout(()=>navigate('/admin/login'), 800)
    }catch(err){ setError(err?.response?.data?.message || 'Registration failed') }
  }

  return (
    <div className="max-w-sm mx-auto p-4">
      <h1 className="text-xl font-semibold mb-4">Admin Register</h1>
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
        {success && <div className="text-green-600 text-sm">{success}</div>}
        <button className="w-full bg-blue-600 text-white rounded py-2">Register</button>
      </form>
      <div className="text-sm text-gray-600 mt-3">Have an account? <Link className="text-blue-600" to="/admin/login">Login</Link></div>
    </div>
  )
}
