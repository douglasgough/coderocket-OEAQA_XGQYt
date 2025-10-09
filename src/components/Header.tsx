import { Link } from 'react-router-dom'
import { Button } from './ui/button'
import { Music } from 'lucide-react'
export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-black/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Music className="h-8 w-8 text-purple-500" />
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Outsider Loops
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/browse" className="text-gray-300 hover:text-white font-medium">
            Browse
          </Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link to="/dashboard">
            <Button variant="ghost" className="text-gray-300 hover:text-white">
              Login
            </Button>
          </Link>
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
            Register
          </Button>
        </div>
      </div>
    </header>
  )
}