import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Play, Download, Heart, Sparkles } from 'lucide-react'
const recommendedLoops = [
  {
    id: 1,
    title: "Cosmic Drift",
    artist: "SpaceSound",
    genre: "Ambient",
    bpm: 110,
    image: "https://picsum.photos/id/4/120/120"
  },
  {
    id: 2,
    title: "Bass Drop",
    artist: "ElectroMind",
    genre: "Dubstep",
    bpm: 150,
    image: "https://picsum.photos/id/5/120/120"
  },
  {
    id: 3,
    title: "Jazz Fusion",
    artist: "SmoothGroove",
    genre: "Jazz",
    bpm: 120,
    image: "https://picsum.photos/id/6/120/120"
  }
]
export default function RecommendedLoops() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Sparkles className="mr-2 h-5 w-5 text-pink-400" />
          Recommended for You
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedLoops.map((loop) => (
            <div key={loop.id} className="bg-gray-800/50 rounded-lg p-4 hover:bg-gray-800/70 transition-colors group">
              <div className="relative mb-3">
                <img 
                  src={loop.image} 
                  alt={loop.title}
                  className="w-full h-24 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    <Play className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <Link to={`/loop/${loop.id}`}>
                <h3 className="font-medium text-white text-sm mb-1 truncate hover:text-purple-400 transition-colors cursor-pointer">
                  {loop.title}
                </h3>
              </Link>
              <p className="text-xs text-gray-400 mb-2 truncate">{loop.artist}</p>
              <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                <span>{loop.genre}</span>
                <span>{loop.bpm} BPM</span>
              </div>
              <div className="flex gap-1">
                <Button size="sm" variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700 text-xs">
                  <Download className="h-3 w-3 mr-1" />
                  Get
                </Button>
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                  <Heart className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}