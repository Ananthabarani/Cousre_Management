import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'


const Layout = () => {
  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-8">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default Layout
