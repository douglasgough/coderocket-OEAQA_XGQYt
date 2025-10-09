import { Link } from 'react-router-dom'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import { Play, Download, Heart } from 'lucide-react'
const featuredLoops = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "SynthWave",
    genre: "Electronic",
    bpm: 128,
    image: "https://picsum.photos/id/1/300/300"
  },
  {
    id: 2,
    title: "Urban Decay",
    artist: "BeatMaker",
    genre: "Hip Hop",
    bpm: 95,
    image: "https://picsum.photos/id/2/300/300"
  },
  {
    id: 3,
    title: "Midnight Pulse",
    artist: "DarkBeats",
    genre: "Trap",
    bpm: 140,
    image: "https://picsum.photos/id/3/300/300"
  },
  {
    id: 4,
    title: "Cosmic Drift",
    artist: "SpaceSound",
    genre: "Ambient",
    bpm: 110,
    image: "https://picsum.photos/id/4/300/300"
  }
]
export default function FeaturedLoops() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Featured Loops
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredLoops.map((loop) => (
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
                </div>
                <Link to={`/loop/${loop.id}`}>
                  <h3 className="font-semibold text-white mb-1 hover:text-purple-400 transition-colors cursor-pointer">
                    {loop.title}
                  </h3>
                </Link>
                <Link to={`/artist/${loop.artist}`}>
                  <p className="text-gray-400 text-sm mb-2 hover:text-purple-400 transition-colors cursor-pointer">
                    {loop.artist}
                  </p>
                </Link>
                <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                  <span>{loop.genre}</span>
                  <span>{loop.bpm} BPM</span>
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
      </div>
    </section>
  )
}