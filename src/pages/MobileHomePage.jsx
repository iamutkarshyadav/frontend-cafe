import { Link } from 'react-router-dom'

export default function MobileHomePage(){
  return (
    <div className="max-w-sm mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-2">Welcome to the Café</h1>
      <p className="text-gray-600 mb-6">Order right from your table.</p>
      <Link to="/menu" className="block w-full text-center bg-blue-600 text-white rounded-lg py-3">Browse Menu</Link>
    </div>
  )
}
