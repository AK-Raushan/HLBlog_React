import React from 'react'
import { Link } from 'react-router-dom'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left */}
        <p className="text-sm">
          © {new Date().getFullYear()} BlogApp. All rights reserved.
        </p>

        {/* Right */}
        <div className="flex space-x-4 mt-3 md:mt-0">
          <Link to="/Privacy" className="hover:text-gray-400">Privacy</Link>
          <Link to="/Terms" className="hover:text-gray-400">Terms</Link>
          <Link to="/Contact" className="hover:text-gray-400">Contact</Link>
        </div>

      </div>
    </footer>
  )
}
