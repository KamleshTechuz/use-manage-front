import Comps from "@/shared/components"
import { Outlet } from "react-router-dom"

export const ContentLayout = () => (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300'>
        <Outlet />
    </div>
)

import { useState } from 'react'

export const FullLayout = () => {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className='flex h-screen'>
      <aside className={`${collapsed ? 'w-16' : 'w-64'} transition-all duration-200 bg-gray-900 text-white`}>
        <Comps.Sidebar collapsed={collapsed} />
      </aside>
      <main className='flex-1 flex flex-col'>
        <header className='h-16 bg-white shadow px-6 flex items-center justify-between'>
            <Comps.Topbar collapsed={collapsed} setCollapsed={setCollapsed} />
        </header>
        <section className='flex-1 overflow-auto p-6 bg-gray-50'>
          <Outlet />
        </section>
      </main>
    </div>
  )
}
