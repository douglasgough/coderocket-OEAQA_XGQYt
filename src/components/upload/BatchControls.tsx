import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Input } from '../ui/input'
import { Copy, Trash2, FolderPlus, Settings } from 'lucide-react'
export default function BatchControls() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">Batch Upload Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Apply to All Files</label>
            <Select>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select action" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="genre">Set Genre</SelectItem>
                <SelectItem value="bpm">Set BPM</SelectItem>
                <SelectItem value="key">Set Key</SelectItem>
                <SelectItem value="mood">Set Mood</SelectItem>
                <SelectItem value="tags">Add Tags</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Batch Value</label>
            <Input 
              placeholder="Enter value to apply"
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
            <Copy className="mr-2 h-4 w-4" />
            Copy Metadata
          </Button>
          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
            <FolderPlus className="mr-2 h-4 w-4" />
            Create Collection
          </Button>
          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
            <Settings className="mr-2 h-4 w-4" />
            Batch Settings
          </Button>
          <Button variant="outline" className="border-red-600 text-red-300 hover:bg-red-900/20">
            <Trash2 className="mr-2 h-4 w-4" />
            Remove All
          </Button>
        </div>
        <div className="bg-gray-800/50 p-4 rounded-lg">
          <h4 className="font-medium text-white mb-2">Quick Templates</h4>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              Electronic Pack
            </Button>
            <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              Hip Hop Kit
            </Button>
            <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              Ambient Collection
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}