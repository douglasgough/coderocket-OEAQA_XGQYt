import { Link } from 'react-router-dom'
import { Button } from '../ui/button'
import { Music, ArrowLeft } from 'lucide-react'
export default function SignupHeader() {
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
            <span className="text-gray-400 text-sm">Already have an account?</span>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}