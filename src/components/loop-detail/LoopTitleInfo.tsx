import { Link } from 'react-router-dom'
import { Card, CardContent } from '../ui/card'
import { Badge } from '../ui/badge'
import { Clock, Music, Heart, Play, Share2 } from 'lucide-react'
import { Button } from '../ui/button'
interface LoopTitleInfoProps {
  loop: {
    title: string
    artist: string
    genre: string
    bpm: number
    duration: string
    key: string
    image: string
    description: string
    releaseDate: string
    plays: string
    downloads: string
    likes: string
  }
}
export default function LoopTitleInfo({ loop }: LoopTitleInfoProps) {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img 
            src={loop.image} 
            alt={loop.title}
            className="w-full md:w-48 h-48 object-cover rounded-lg"
          />
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{loop.title}</h1>
              <Link to={`/artist/${loop.artist}`}>
                <p className="text-xl text-purple-400 mb-4 hover:text-purple-300 transition-colors cursor-pointer">
                  by {loop.artist}
                </p>
              </Link>
              <p className="text-gray-300 leading-relaxed">{loop.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
                <Music className="w-3 h-3 mr-1" />
                {loop.genre}
              </Badge>
              <Badge variant="secondary" className="bg-blue-600/20 text-blue-300">
                {loop.bpm} BPM
              </Badge>
              <Badge variant="secondary" className="bg-green-600/20 text-green-300">
                <Clock className="w-3 h-3 mr-1" />
                {loop.duration}
              </Badge>
              <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-300">
                {loop.key}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <div className="flex items-center">
                  <Play className="w-4 h-4 mr-1" />
                  {loop.plays} plays
                </div>
                <div className="flex items-center">
                  <Heart className="w-4 h-4 mr-1" />
                  {loop.likes} likes
                </div>
                <div>Released: {new Date(loop.releaseDate).toLocaleDateString()}</div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  <Heart className="w-4 h-4 mr-2" />
                  Like
                </Button>
                <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}