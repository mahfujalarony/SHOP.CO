"use client"
import { Menu, Search } from 'lucide-react';
import React from 'react'
import { Sidebar } from 'primereact/sidebar';


const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  }

  return (
    <div className='h-40'>
            {/* banner */}
            <div className='bg-gray-800 px-6 py-2 h-12 flex justify-center items-center text-white'>
              <p className='text-xs md:text-sm  pt-2 py-2'>Sign up and get 20% off to your first order. <span className='underline font-bold'>Sign Up Now</span></p>
            </div>

            <nav className='flex justify-between items-center px-6 py-4'>

        {/* logo */}
        <div>
          <h1 className='text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent'>shop.co</h1>
        </div>
        <div className="hidden sm:flex sm:items-center">
          <a href="#" className="text-gray-800 text-sm font-semibold hover:text-purple-600 mr-4">Shop</a>
          <a href="#" className="text-gray-800 text-sm font-semibold hover:text-purple-600 mr-4">On Sale</a>
          <a href="#" className="text-gray-800 text-sm font-semibold hover:text-purple-600 mr-4">New Arrivals</a>
          <a href="#" className="text-gray-800 text-sm font-semibold hover:text-purple-600">Brands</a>
        </div>

        {/* search */}

          <div className="hidden md:flex items-center border pl-4 gap-2 border-gray-500/30 h-[46px] rounded-full overflow-hidden max-w-md w-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 30 30" fill="#6B7280">
                <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8"/>
            </svg>
            <input type="text" placeholder="Search" className="w-full h-full outline-none text-gray-500 bg-transparent placeholder-gray-500 text-sm" />
        </div>

        <Search className='md:hidden' size={22} />
        <Menu className='md:hidden' size={28} onClick={() => setSidebarOpen(!sidebarOpen)} />

        <Sidebar
          visible={sidebarOpen}
          onHide={() => setSidebarOpen(false)}
          className="w-64"
        >
          <div className="flex flex-col gap-4 mt-6">
            <a className="sidebar-link" href="#" onClick={toggleSidebar}>Shop</a>
            <a className="sidebar-link" href="#" onClick={toggleSidebar}>On Sale</a>
            <a className="sidebar-link" href="#" onClick={toggleSidebar}>New Arrivals</a>
            <a className="sidebar-link" href="#" onClick={toggleSidebar}>Brands</a>
          </div>
        </Sidebar>

            </nav>
    </div>
  )
}

export default Navbar
