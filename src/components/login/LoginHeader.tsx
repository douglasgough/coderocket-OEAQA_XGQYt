import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { Music, ArrowLeft } from 'lucide-react'
export default function LoginHeader() {
  return (
    <header className="border-b border-gray-800 bg-black/90 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link to="/" className="flex items-center space-x-2">
              <Music className="h-8 w-8 text-purple-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Outsider Loops
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-400 text-sm">Don't have an account?</span>
            <Link to="/signup">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}