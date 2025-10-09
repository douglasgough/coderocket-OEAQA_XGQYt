import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { ChevronLeft, ChevronRight, Play, Star } from 'lucide-react'
import { useState } from 'react'
const collections = [
  {
    id: 1,
    title: "Dark Synthwave Essentials",
    description: "Retro-futuristic loops with a dark edge",
    loopCount: 24,
    image: "https://picsum.photos/id/10/300/200",
    curator: "NeonMaster"
  },
  {
    id: 2,
    title: "Underground Hip Hop",
    description: "Raw beats from the streets",
    loopCount: 18,
    image: "https://picsum.photos/id/11/300/200",
    curator: "UrbanBeats"
  },
  {
    id: 3,
    title: "Ambient Textures",
    description: "Atmospheric soundscapes for deep focus",
    loopCount: 32,
    image: "https://picsum.photos/id/12/300/200",
    curator: "SoundScaper"
  },
  {
    id: 4,
    title: "Trap Bangers",
    description: "Hard-hitting trap loops that slap",
    loopCount: 20,
    image: "https://picsum.photos/id/13/300/200",
    curator: "TrapLord"
  }
]
export default function FeaturedCollections() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 3
  const maxIndex = Math.max(0, collections.length - itemsPerView)
  const nextSlide = () => {
    setCurrentIndex(Math.min(currentIndex + 1, maxIndex))
  }
  const prevSlide = () => {
    setCurrentIndex(Math.max(currentIndex - 1, 0))
  }
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <Star className="mr-2 h-6 w-6 text-yellow-400" />
          Featured Collections
        </h2>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={nextSlide}
            disabled={currentIndex === maxIndex}
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
        >
          {collections.map((collection) => (
            <div key={collection.id} className="w-1/3 flex-shrink-0 px-2">
              <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-all duration-300 group">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={collection.image} 
                      alt={collection.title}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-lg flex items-center justify-center">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {collection.loopCount} loops
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-white mb-1">{collection.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{collection.description}</p>
                    <p className="text-xs text-purple-400">Curated by {collection.curator}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}