import { Link } from 'react-router-dom'
import { Music, Twitter, Instagram, Youtube } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Music className="h-6 w-6 text-purple-500" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Outsider Loops
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Unleashing creativity through premium audio loops and cutting-edge music production tools.
            </p>
            <div className="flex space-x-4">
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Youtube className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Library</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/browse" className="hover:text-white transition-colors">
                  Browse Loops
                </Link>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">New Releases</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Top Charts</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Genres</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Artists</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/artist-dashboard" className="hover:text-white transition-colors">
                  Artist Login
                </Link>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Become an Artist</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artist Resources</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Royalty Info</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Outsider Loops. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}