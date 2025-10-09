import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Music, Users, Play, Download, TrendingUp } from 'lucide-react'
interface ArtistStatsProps {
  artist: {
    stats: {
      loops: number
      followers: number
      totalPlays: number
      downloads: number
    }
  }
}
export default function ArtistStats({ artist }: ArtistStatsProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <TrendingUp className="mr-2 h-5 w-5 text-green-400" />
          Artist Stats
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gray-800/50 rounded-lg">
            <Music className="w-6 h-6 mx-auto mb-2 text-purple-400" />
            <div className="text-2xl font-bold text-white">{artist.stats.loops}</div>
            <div className="text-xs text-gray-400">Loops</div>
          </div>
          <div className="text-center p-3 bg-gray-800/50 rounded-lg">
            <Users className="w-6 h-6 mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-bold text-white">{formatNumber(artist.stats.followers)}</div>
            <div className="text-xs text-gray-400">Followers</div>
          </div>
          <div className="text-center p-3 bg-gray-800/50 rounded-lg">
            <Play className="w-6 h-6 mx-auto mb-2 text-green-400" />
            <div className="text-2xl font-bold text-white">{formatNumber(artist.stats.totalPlays)}</div>
            <div className="text-xs text-gray-400">Total Plays</div>
          </div>
          <div className="text-center p-3 bg-gray-800/50 rounded-lg">
            <Download className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-white">{formatNumber(artist.stats.downloads)}</div>
            <div className="text-xs text-gray-400">Downloads</div>
          </div>
        </div>
        <div className="text-center pt-4 border-t border-gray-700">
          <div className="text-sm text-gray-400 mb-1">Average Rating</div>
          <div className="flex justify-center items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <div key={star} className="w-4 h-4 bg-yellow-400 rounded-sm" />
            ))}
            <span className="text-white ml-2">4.8</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}