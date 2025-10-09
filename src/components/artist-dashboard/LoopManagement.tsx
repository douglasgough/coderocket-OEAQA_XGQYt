import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Music, Play, Download, Eye, Edit, Trash2, MoreHorizontal } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu'
const artistLoops = [
  {
    id: 1,
    title: "Neon Dreams",
    genre: "Electronic",
    status: "Published",
    plays: "45.2K",
    downloads: "12.8K",
    earnings: "$284",
    uploadDate: "2024-01-15",
    image: "https://picsum.photos/id/1/60/60"
  },
  {
    id: 7,
    title: "Retro Pulse",
    genre: "Synthwave",
    status: "Published",
    plays: "38.5K",
    downloads: "9.2K",
    earnings: "$198",
    uploadDate: "2024-01-10",
    image: "https://picsum.photos/id/7/60/60"
  },
  {
    id: 8,
    title: "Cyber City",
    genre: "Electronic",
    status: "Draft",
    plays: "0",
    downloads: "0",
    earnings: "$0",
    uploadDate: "2024-01-20",
    image: "https://picsum.photos/id/8/60/60"
  },
  {
    id: 9,
    title: "Analog Dreams",
    genre: "Ambient",
    status: "Under Review",
    plays: "0",
    downloads: "0",
    earnings: "$0",
    uploadDate: "2024-01-18",
    image: "https://picsum.photos/id/9/60/60"
  }
]
export default function LoopManagement() {
  const [sortBy, setSortBy] = useState('newest')
  const [filterStatus, setFilterStatus] = useState('all')
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Published':
        return 'bg-green-600/20 text-green-300'
      case 'Draft':
        return 'bg-yellow-600/20 text-yellow-300'
      case 'Under Review':
        return 'bg-blue-600/20 text-blue-300'
      default:
        return 'bg-gray-600/20 text-gray-300'
    }
  }
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-white">
            <Music className="mr-2 h-5 w-5 text-purple-400" />
            Loop Management
          </CardTitle>
          <div className="flex items-center space-x-4">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Published">Published</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Under Review">Under Review</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="earnings">Highest Earnings</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {artistLoops.map((loop) => (
            <div key={loop.id} className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors">
              <img 
                src={loop.image} 
                alt={loop.title}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <Link to={`/loop/${loop.id}`}>
                    <h3 className="font-medium text-white truncate hover:text-purple-400 transition-colors cursor-pointer">
                      {loop.title}
                    </h3>
                  </Link>
                  <Badge variant="secondary" className={getStatusColor(loop.status)}>
                    {loop.status}
                  </Badge>
                </div>
                <p className="text-sm text-gray-400">{loop.genre} • Uploaded {new Date(loop.uploadDate).toLocaleDateString()}</p>
              </div>
              <div className="hidden md:flex items-center space-x-6 text-sm text-gray-400">
                <div className="text-center">
                  <div className="text-white font-medium">{loop.plays}</div>
                  <div>Plays</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-medium">{loop.downloads}</div>
                  <div>Downloads</div>
                </div>
                <div className="text-center">
                  <div className="text-green-400 font-medium">{loop.earnings}</div>
                  <div>Earned</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                  <Play className="h-4 w-4" />
                </Button>
                <Link to={`/loop/${loop.id}`}>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                    <Eye className="h-4 w-4" />
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-gray-800 border-gray-700" align="end">
                    <DropdownMenuItem className="text-gray-300 hover:bg-gray-700">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Loop
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-gray-300 hover:bg-gray-700">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-400 hover:bg-gray-700">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}