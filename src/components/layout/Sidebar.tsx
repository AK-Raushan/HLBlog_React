import React from 'react'
import { Link } from 'react-router-dom'

export const Sidebar:React.FC = () => {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-4">
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>

      <nav className="flex flex-col gap-2">
        <Link to="/">Home</Link>
        <Link to="/posts">Posts</Link>
        <Link to="/users">Users</Link>
      </nav>
    </div>
  )
}
