import React from 'react'
import TopMenu from '../components/TopMenu'
import { NavLink, Outlet } from 'react-router-dom'

function LibrarianLayout() {
  return (
    <>
        <TopMenu />
        <nav className='flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2 sm:px-4 sm:py-3'>
          <NavLink
            to='/librarian/borrowing'
            className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Borrow Book
          </NavLink>
          <NavLink
            to='/librarian/return'
            className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Return Book
          </NavLink>
        </nav>
        <div className='h-full min-h-screen min-w-0 bg-gray-100 p-3 sm:p-4'>
                <Outlet />
        </div>
    </>
  )
}

export default LibrarianLayout