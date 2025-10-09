import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { Music, Search, User, Settings, LogOut, Bell, Upload, BarChart3 } from 'lucide-react'
export default function ArtistDashboardHeader() {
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
            <Link to="/artist-dashboard" className="text-purple-400 hover:text-purple-300 font-medium">
              Dashboard
            </Link>
            <Link to="/browse" className="text-gray-300 hover:text-white font-medium">
              Browse
            </Link>
            <Link to="/upload">
              <Button variant="ghost" className="text-gray-300 hover:text-white">
                <Upload className="mr-2 h-4 w-4" />
                Upload
              </Button>
            </Link>
            <Button variant="ghost" className="text-gray-300 hover:text-white">
              <BarChart3 className="mr-2 h-4 w-4" />
              Analytics
            </Button>
          </nav>
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search your loops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <Bell className="h-5 w-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="https://picsum.photos/id/91/40/40" alt="SynthWave" />
                    <AvatarFallback>SW</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-gray-800 border-gray-700" align="end">
                <Link to="/artist/SynthWave">
                  <DropdownMenuItem className="text-gray-300 hover:bg-gray-700">
                    <User className="mr-2 h-4 w-4" />
                    View Profile
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem className="text-gray-300 hover:bg-gray-700">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <Link to="/">
                  <DropdownMenuItem className="text-gray-300 hover:bg-gray-700">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}