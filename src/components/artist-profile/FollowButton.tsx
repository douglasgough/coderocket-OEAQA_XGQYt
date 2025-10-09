import { useState } from 'react'
import { Button } from '../ui/button'
import { Heart, UserPlus, Star } from 'lucide-react'
interface FollowButtonProps {
  artist: {
    name: string
    stats: {
      followers: number
    }
  }
}
export default function FollowButton({ artist }: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(false)
  const [isFavorited, setIsFavorited] = useState(false)
  return (
    <div className="space-y-3">
      <Button 
        onClick={() => setIsFollowing(!isFollowing)}
        className={`w-full ${
          isFollowing 
            ? 'bg-gray-700 hover:bg-gray-600 text-white' 
            : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
        }`}
      >
        <UserPlus className="mr-2 h-4 w-4" />
        {isFollowing ? 'Following' : 'Follow Artist'}
      </Button>
      <Button 
        variant="outline" 
        onClick={() => setIsFavorited(!isFavorited)}
        className={`w-full border-gray-600 ${
          isFavorited 
            ? 'bg-red-600/20 border-red-500 text-red-300 hover:bg-red-600/30' 
            : 'text-gray-300 hover:bg-gray-800'
        }`}
      >
        <Heart className={`mr-2 h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
        {isFavorited ? 'Favorited' : 'Add to Favorites'}
      </Button>
      <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
        <Star className="mr-2 h-4 w-4" />
        Rate Artist
      </Button>
    </div>
  )
}