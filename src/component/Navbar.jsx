import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { Auth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useContext(Auth)

  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300
     ${
       isActive
         ? 'bg-indigo-600 text-white shadow-lg'
         : 'text-gray-700 hover:bg-indigo-100 hover:text-indigo-600'
     }`

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-indigo-600 tracking-wide">
          CourseHub
        </h1>

        {/* Links */}
        <div className="flex items-center gap-4">

          <NavLink to="/" className={linkStyle}>Courses</NavLink>

          {/* USER only */}
          {user?.role === 'user' && (
            <NavLink to="/cart" className={linkStyle}>Cart</NavLink>
          )}

          {/* ADMIN only */}
          {user?.role === 'admin' && (
            <NavLink to="/add" className={linkStyle}>Add Course</NavLink>
          )}

          {/* Auth buttons */}
          {!user ? (
            <>
              <NavLink to="/login" className={linkStyle}>Login</NavLink>
              <NavLink to="/signup" className={linkStyle}>Sign Up</NavLink>
            </>
          ) : (
            <>
              {/* USER AVATAR */}
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white
                              flex items-center justify-center font-bold text-lg">
                {user.username.charAt(0).toUpperCase()}
              </div>

              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg text-sm font-semibold
                           bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
