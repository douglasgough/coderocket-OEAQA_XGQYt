import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { User, Music, Heart, ExternalLink } from 'lucide-react'
interface ArtistSectionProps {
  artist: string
}
export default function ArtistSection({ artist }: ArtistSectionProps) {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <User className="mr-2 h-5 w-5 text-purple-400" />
          Artist Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://picsum.photos/id/91/64/64" alt={artist} />
            <AvatarFallback>{artist.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <Link to={`/artist/${artist}`}>
              <h3 className="font-semibold text-white text-lg hover:text-purple-400 transition-colors cursor-pointer">
                {artist}
              </h3>
            </Link>
            <p className="text-gray-400 text-sm">Electronic Music Producer</p>
          </div>
        </div>
        <p className="text-gray-300 text-sm">
          Creating atmospheric electronic soundscapes that blend retro aesthetics with modern production techniques. 
          Specializing in synthwave, ambient, and experimental electronic music.
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-white">47</div>
            <div className="text-xs text-gray-400">Loops</div>
          </div>
          <div>
            <div className="text-lg font-bold text-white">12.5K</div>
            <div className="text-xs text-gray-400">Followers</div>
          </div>
          <div>
            <div className="text-lg font-bold text-white">89K</div>
            <div className="text-xs text-gray-400">Plays</div>
          </div>
        </div>
        <div className="space-y-2">
          <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
            <Heart className="mr-2 h-4 w-4" />
            Follow Artist
          </Button>
          <Link to={`/artist/${artist}`}>
            <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
              <Music className="mr-2 h-4 w-4" />
              View All Loops
            </Button>
          </Link>
          <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
            <ExternalLink className="mr-2 h-4 w-4" />
            Artist Website
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}