import { Button } from '../ui/button'
import { Upload, Plus } from 'lucide-react'
export default function UploadButton() {
  return (
    <div className="flex items-center space-x-3">
      <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
        <Upload className="mr-2 h-4 w-4" />
        Upload New Loop
      </Button>
      <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
        <Plus className="mr-2 h-4 w-4" />
        Create Collection
      </Button>
    </div>
  )
}