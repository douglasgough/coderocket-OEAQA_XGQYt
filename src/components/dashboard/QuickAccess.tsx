import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Heart, Folder, Plus, ArrowRight } from 'lucide-react'
export default function QuickAccess() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">Quick Access</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button variant="ghost" className="w-full justify-between text-gray-300 hover:bg-gray-800 hover:text-white">
          <div className="flex items-center">
            <Heart className="mr-3 h-4 w-4 text-red-400" />
            Favorites
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-500 mr-2">23</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Button>
        <Button variant="ghost" className="w-full justify-between text-gray-300 hover:bg-gray-800 hover:text-white">
          <div className="flex items-center">
            <Folder className="mr-3 h-4 w-4 text-blue-400" />
            My Collections
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-500 mr-2">5</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Button>
        <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
          <Plus className="mr-2 h-4 w-4" />
          Create Collection
        </Button>
      </CardContent>
    </Card>
  )
}