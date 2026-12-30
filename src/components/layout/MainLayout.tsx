import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import CommandPalette from '../features/CommandPalette'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CommandPalette />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
