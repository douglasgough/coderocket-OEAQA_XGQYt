import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Play, Download, Heart, Grid3X3, List, Music } from 'lucide-react'
import WaveformPreview from '../browse/WaveformPreview'
// Mock artist loops data
const artistLoops = [
  {
    id: 1,
    title: "Neon Dreams",
    genre: "Electronic",
    mood: "Energetic",
    bpm: 128,
    duration: "2:45",
    plays: "45.2K",
    downloads: "12.8K",
    image: "https://picsum.photos/id/1/300/300",
    waveform: [0.2, 0.8, 0.4, 0.9, 0.3, 0.7, 0.5, 0.6, 0.8, 0.2, 0.9, 0.4, 0.7, 0.3, 0.8, 0.5],
    releaseDate: "2024-01-15"
  },
  {
    id: 7,
    title: "Retro Pulse",
    genre: "Synthwave",
    mood: "Nostalgic",
    bpm: 120,
    duration: "3:20",
    plays: "38.5K",
    downloads: "9.2K",
    image: "https://picsum.photos/id/7/300/300",
    waveform: [0.3, 0.6, 0.8, 0.4, 0.9, 0.2, 0.7, 0.5, 0.6, 0.8, 0.3, 0.9, 0.4, 0.7, 0.2, 0.8],
    releaseDate: "2024-01-10"
  },
  {
    id: 8,
    title: "Cyber City",
    genre: "Electronic",
    mood: "Futuristic",
    bpm: 135,
    duration: "2:58",
    plays: "52.1K",
    downloads: "15.3K",
    image: "https://picsum.photos/id/8/300/300",
    waveform: [0.4, 0.7, 0.3, 0.9, 0.5, 0.8, 0.2, 0.6, 0.9, 0.4, 0.7, 0.3, 0.8, 0.5, 0.6, 0.9],
    releaseDate: "2024-01-05"
  },
  {
    id: 9,
    title: "Analog Dreams",
    genre: "Ambient",
    mood: "Dreamy",
    bpm: 95,
    duration: "4:12",
    plays: "29.8K",
    downloads: "7.5K",
    image: "https://picsum.photos/id/9/300/300",
    waveform: [0.2, 0.5, 0.7, 0.3, 0.8, 0.4, 0.6, 0.9, 0.2, 0.7, 0.5, 0.8, 0.3, 0.6, 0.9, 0.4],
    releaseDate: "2023-12-28"
  }
]
interface PortfolioGridProps {
  artist: {
    name: string
    displayName: string
  }
}
export default function PortfolioGrid({ artist }: PortfolioGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')
  const [filterGenre, setFilterGenre] = useState('all')
  const genres = ['all', ...Array.from(new Set(artistLoops.map(loop => loop.genre)))]
  const filteredAndSortedLoops = artistLoops
    .filter(loop => filterGenre === 'all' || loop.genre === filterGenre)
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return parseInt(b.plays.replace('K', '000').replace('.', '')) - parseInt(a.plays.replace('K', '000').replace('.', ''))
        case 'downloads':
          return parseInt(b.downloads.replace('K', '000').replace('.', '')) - parseInt(a.downloads.replace('K', '000').replace('.', ''))
        case 'bpm-low':
          return a.bpm - b.bpm
        case 'bpm-high':
          return b.bpm - a.bpm
        case 'newest':
        default:
          return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      }
    })
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Music className="mr-2 h-5 w-5 text-purple-400" />
          {artist.displayName}'s Portfolio
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Filter and Sort Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Select value={filterGenre} onValueChange={setFilterGenre}>
              <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                {genres.map(genre => (
                  <SelectItem key={genre} value={genre}>
                    {genre === 'all' ? 'All Genres' : genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 bg-gray-800 border-gray-700 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="downloads">Most Downloaded</SelectItem>
                <SelectItem value="bpm-low">BPM (Low to High)</SelectItem>
                <SelectItem value="bpm-high">BPM (High to Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
        {/* Results Count */}
        <div className="text-gray-300">
          <span className="text-lg font-medium">{filteredAndSortedLoops.length} loops found</span>
        </div>
        {/* Portfolio Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAndSortedLoops.map((loop) => (
              <Card key={loop.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 group">
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img 
                      src={loop.image} 
                      alt={loop.title}
                      className="w-full h-32 object-cover rounded-lg"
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
                  <WaveformPreview waveform={loop.waveform} />
                  <Link to={`/loop/${loop.id}`}>
                    <h3 className="font-semibold text-white mb-1 mt-3 hover:text-purple-400 transition-colors cursor-pointer">
                      {loop.title}
                    </h3>
                  </Link>
                  <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                    <span>{loop.genre}</span>
                    <span>{loop.bpm} BPM</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-400 mb-3">
                    <span>{loop.plays} plays</span>
                    <span>{loop.downloads} downloads</span>
                  </div>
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
            {filteredAndSortedLoops.map((loop) => (
              <Card key={loop.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={loop.image} 
                      alt={loop.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      <div>
                        <Link to={`/loop/${loop.id}`}>
                          <h3 className="font-semibold text-white truncate hover:text-purple-400 transition-colors cursor-pointer">
                            {loop.title}
                          </h3>
                        </Link>
                        <p className="text-gray-400 text-sm truncate">{loop.genre}</p>
                      </div>
                      <WaveformPreview waveform={loop.waveform} height={20} />
                    </div>
                    <div className="hidden sm:block text-sm text-gray-400">{loop.bpm} BPM</div>
                    <div className="hidden md:block text-sm text-gray-400">{loop.plays}</div>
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
      </CardContent>
    </Card>
  )
}