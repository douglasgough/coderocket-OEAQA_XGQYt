import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Music, Search, User } from 'lucide-react'
export default function BrowseHeader() {
  const [searchQuery, setSearchQuery] = useState('')
  return (
    <header className="border-b border-gray-800 bg-black/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center space-x-2">
            <Music className="h-8 w-8 text-purple-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Outsider Loops
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/browse" className="text-purple-400 hover:text-purple-300 font-medium">
              Browse
            </Link>
            <Link to="/dashboard" className="text-gray-300 hover:text-white">
              Dashboard
            </Link>
          </nav>
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search loops, artists, genres..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/dashboard">
              <Button variant="ghost" className="text-gray-300 hover:text-white">
                <User className="mr-2 h-4 w-4" />
                Login
              </Button>
            </Link>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              Register
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}