import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { TrendingUp, Play, Download, Heart, Flame } from 'lucide-react'
import WaveformPreview from './WaveformPreview'
const trendingLoops = [
  {
    id: 1,
    title: "Viral Beat",
    artist: "TrendSetter",
    genre: "Hip Hop",
    bpm: 140,
    duration: "2:15",
    plays: "125K",
    image: "https://picsum.photos/id/20/80/80",
    waveform: [0.3, 0.8, 0.2, 0.9, 0.4, 0.7, 0.5, 0.6, 0.8, 0.3, 0.9, 0.2, 0.7, 0.4, 0.8, 0.5],
    trend: "+45%"
  },
  {
    id: 2,
    title: "Electric Storm",
    artist: "VoltageKid",
    genre: "Electronic",
    bpm: 128,
    duration: "3:02",
    plays: "98K",
    image: "https://picsum.photos/id/21/80/80",
    waveform: [0.2, 0.7, 0.4, 0.8, 0.3, 0.9, 0.5, 0.6, 0.7, 0.2, 0.8, 0.4, 0.6, 0.3, 0.9, 0.5],
    trend: "+32%"
  },
  {
    id: 3,
    title: "Midnight Drive",
    artist: "NightCruiser",
    genre: "Synthwave",
    bpm: 110,
    duration: "4:20",
    plays: "87K",
    image: "https://picsum.photos/id/22/80/80",
    waveform: [0.4, 0.6, 0.3, 0.8, 0.2, 0.9, 0.5, 0.7, 0.6, 0.3, 0.8, 0.4, 0.7, 0.2, 0.9, 0.5],
    trend: "+28%"
  },
  {
    id: 4,
    title: "Bass Cannon",
    artist: "SubWoofer",
    genre: "Dubstep",
    bpm: 150,
    duration: "2:45",
    plays: "76K",
    image: "https://picsum.photos/id/23/80/80",
    waveform: [0.1, 0.9, 0.2, 0.8, 0.4, 0.7, 0.6, 0.3, 0.9, 0.1, 0.8, 0.5, 0.7, 0.4, 0.6, 0.8],
    trend: "+25%"
  }
]
export default function TrendingLoops() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Flame className="mr-2 h-6 w-6 text-orange-400" />
          Trending This Week
        </h2>
        <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
          View All Trending
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trendingLoops.map((loop, index) => (
          <Card key={loop.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-white font-bold text-sm">
                  {index + 1}
                </div>
                <img 
                  src={loop.image} 
                  alt={loop.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white truncate">{loop.title}</h3>
                      <p className="text-gray-400 text-sm truncate">{loop.artist}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-green-400 text-sm">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {loop.trend}
                      </div>
                      <div className="text-gray-400 text-xs">{loop.plays} plays</div>
                    </div>
                  </div>
                  <WaveformPreview waveform={loop.waveform} height={16} />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-400">
                      <span>{loop.genre}</span>
                      <span>{loop.bpm} BPM</span>
                      <span>{loop.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                        <Play className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                        <Download className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                        <Heart className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}