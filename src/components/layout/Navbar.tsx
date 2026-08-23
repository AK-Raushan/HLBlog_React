import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthContext } from '../../features/auth/AuthContext';

export const Navbar : React.FC = () => {
  const { data: response } = useAuthContext();
  

  const [userData] = useState(response?.data);
  
   useEffect(() => {
    console.log("User Data in Navbar:", userData);
   }, []);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-12xl mx-auto px-4">
        
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="text-xl font-bold">
            BlogApp
          </div>

          {/* Links */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-gray-300">Home</Link>
            <Link to="/posts" className="hover:text-gray-300">Posts</Link>
            <Link to="/about" className="hover:text-gray-300">About</Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex space-x-4 items-center">
              {userData ? (
                <><span className="text-sm">Hello, {userData.name}</span>
                <Link 
                  to="/logout"
                  className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </Link></>
              ) : (
                <>
            <Link to="/login" className="hover:text-gray-300">Login</Link>
            <Link 
              to="/register" 
              className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
            >
              Register
            </Link>
            </>
              )}
          </div>

        </div>
      </div>
    </nav>
  )
}
