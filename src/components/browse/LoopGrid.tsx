import { useState } from 'react'
import { Card, CardContent } from '../ui/card'
import { Button } from '../ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Play, Download, Heart, Grid3X3, List } from 'lucide-react'
const loops = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "SynthWave",
    genre: "Electronic",
    mood: "Energetic",
    bpm: 128,
    duration: "2:45",
    image: "https://picsum.photos/id/1/300/300"
  },
  {
    id: 2,
    title: "Urban Decay",
    artist: "BeatMaker",
    genre: "Hip Hop",
    mood: "Dark",
    bpm: 95,
    duration: "3:12",
    image: "https://picsum.photos/id/2/300/300"
  },
  {
    id: 3,
    title: "Midnight Pulse",
    artist: "DarkBeats",
    genre: "Trap",
    mood: "Aggressive",
    bpm: 140,
    duration: "2:30",
    image: "https://picsum.photos/id/3/300/300"
  },
  {
    id: 4,
    title: "Cosmic Drift",
    artist: "SpaceSound",
    genre: "Ambient",
    mood: "Atmospheric",
    bpm: 110,
    duration: "4:15",
    image: "https://picsum.photos/id/4/300/300"
  },
  {
    id: 5,
    title: "Bass Drop",
    artist: "ElectroMind",
    genre: "Dubstep",
    mood: "Energetic",
    bpm: 150,
    duration: "2:58",
    image: "https://picsum.photos/id/5/300/300"
  },
  {
    id: 6,
    title: "Jazz Fusion",
    artist: "SmoothGroove",
    genre: "Jazz",
    mood: "Chill",
    bpm: 120,
    duration: "3:45",
    image: "https://picsum.photos/id/6/300/300"
  }
]
export default function LoopGrid() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-gray-300">
          <span className="text-lg font-medium">2,847 loops found</span>
        </div>
        <div className="flex items-center gap-4">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40 bg-gray-800 border-gray-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700">
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="bpm-low">BPM (Low to High)</SelectItem>
              <SelectItem value="bpm-high">BPM (High to Low)</SelectItem>
              <SelectItem value="duration">Duration</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex border border-gray-700 rounded-md">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {loops.map((loop) => (
            <Card key={loop.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 group">
              <CardContent className="p-4">
                <div className="relative mb-4">
                  <img 
                    src={loop.image} 
                    alt={loop.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {loop.duration}
                  </div>
                </div>
                <h3 className="font-semibold text-white mb-1">{loop.title}</h3>
                <p className="text-gray-400 text-sm mb-2">{loop.artist}</p>
                <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                  <span>{loop.genre}</span>
                  <span>{loop.bpm} BPM</span>
                </div>
                <div className="text-xs text-purple-400 mb-3">{loop.mood}</div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700">
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                  <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                    <Heart className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {loops.map((loop) => (
            <Card key={loop.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <img 
                    src={loop.image} 
                    alt={loop.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{loop.title}</h3>
                    <p className="text-gray-400 text-sm truncate">{loop.artist}</p>
                  </div>
                  <div className="hidden sm:block text-sm text-gray-400">{loop.genre}</div>
                  <div className="hidden sm:block text-sm text-purple-400">{loop.mood}</div>
                  <div className="hidden md:block text-sm text-gray-400">{loop.bpm} BPM</div>
                  <div className="hidden md:block text-sm text-gray-400">{loop.duration}</div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                      <Play className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}