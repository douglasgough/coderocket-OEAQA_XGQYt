import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Play, Clock } from 'lucide-react'
const recentLoops = [
  {
    id: 1,
    title: "Midnight Pulse",
    artist: "DarkBeats",
    genre: "Trap",
    playedAt: "2 hours ago",
    image: "https://picsum.photos/id/1/60/60"
  },
  {
    id: 2,
    title: "Neon Dreams",
    artist: "SynthWave",
    genre: "Electronic",
    playedAt: "5 hours ago",
    image: "https://picsum.photos/id/2/60/60"
  },
  {
    id: 3,
    title: "Urban Decay",
    artist: "BeatMaker",
    genre: "Hip Hop",
    playedAt: "1 day ago",
    image: "https://picsum.photos/id/3/60/60"
  }
]
export default function RecentlyPlayed() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Clock className="mr-2 h-5 w-5 text-purple-400" />
          Recently Played
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentLoops.map((loop) => (
          <div key={loop.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800/50 transition-colors">
            <img 
              src={loop.image} 
              alt={loop.title}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <Link to={`/loop/${loop.id}`}>
                <h3 className="font-medium text-white truncate hover:text-purple-400 transition-colors cursor-pointer">
                  {loop.title}
                </h3>
              </Link>
              <p className="text-sm text-gray-400 truncate">{loop.artist} • {loop.genre}</p>
            </div>
            <div className="text-xs text-gray-500">{loop.playedAt}</div>
            <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
              <Play className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}