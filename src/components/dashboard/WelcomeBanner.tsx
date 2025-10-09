import { Link } from 'react-router-dom'
import { Card, CardContent } from '../ui/card'
import { Button } from '../ui/button'
import { Headphones, TrendingUp } from 'lucide-react'
export default function WelcomeBanner() {
  return (
    <Card className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-gray-700">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, John!</h1>
            <p className="text-gray-300">Ready to create something amazing today?</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/browse">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                <Headphones className="mr-2 h-4 w-4" />
                Browse New Loops
              </Button>
            </Link>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Analytics
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}