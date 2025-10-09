import { Badge } from '../ui/badge'
import { MapPin, Calendar, ExternalLink, Instagram, Twitter } from 'lucide-react'
interface ArtistBannerProps {
  artist: {
    name: string
    displayName: string
    bio: string
    image: string
    bannerImage: string
    location: string
    joinDate: string
    genres: string[]
    socialLinks: {
      website: string
      instagram: string
      twitter: string
    }
  }
}
export default function ArtistBanner({ artist }: ArtistBannerProps) {
  return (
    <div className="relative">
      {/* Banner Image */}
      <div 
        className="h-64 md:h-80 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${artist.bannerImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>
      {/* Artist Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6">
            {/* Artist Avatar */}
            <div className="relative">
              <img 
                src={artist.image} 
                alt={artist.displayName}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/20 object-cover"
              />
            </div>
            {/* Artist Details */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {artist.displayName}
                </h1>
                <p className="text-gray-300 text-lg max-w-3xl leading-relaxed">
                  {artist.bio}
                </p>
              </div>
              {/* Genres */}
              <div className="flex flex-wrap gap-2">
                {artist.genres.map((genre, index) => (
                  <Badge key={index} variant="secondary" className="bg-purple-600/20 text-purple-300">
                    {genre}
                  </Badge>
                ))}
              </div>
              {/* Location and Join Date */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {artist.location}
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Joined {new Date(artist.joinDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long' 
                  })}
                </div>
              </div>
              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <a 
                  href={artist.socialLinks.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
                <a 
                  href={`https://instagram.com/${artist.socialLinks.instagram.replace('@', '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href={`https://twitter.com/${artist.socialLinks.twitter.replace('@', '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}