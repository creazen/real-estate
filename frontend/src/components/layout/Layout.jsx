import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import './Layout.css'

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const toggleSidebar = () => {
    setSidebarOpen((current) => !current)
  }

  return (
    <div
      className={`app-layout ${
        sidebarOpen ? 'sidebar-open' : 'sidebar-closed'
      }`}
    >
      <Sidebar
        open={sidebarOpen}
        onToggle={toggleSidebar}
      />

      <div className="layout-main">
        <Header
          sidebarOpen={sidebarOpen}
          onSidebarToggle={toggleSidebar}
        />

        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout