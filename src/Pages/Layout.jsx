import React from 'react'
import { Outlet } from 'react-router'
import Sidebar from '../Components/Sidebar'

export default function Layout() {
    return (
        <>
            <Sidebar />
            <div className="sm:ml-72 my-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-300">
                <Outlet />
            </div>
        </>
    )
}
