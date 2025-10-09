import { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs'
import { Music, Zap, Heart, TrendingUp, Star, Clock } from 'lucide-react'
const categories = [
  { id: 'all', label: 'All Loops', icon: Music },
  { id: 'electronic', label: 'Electronic', icon: Zap },
  { id: 'hip-hop', label: 'Hip Hop', icon: Heart },
  { id: 'trending', label: 'Trending', icon: TrendingUp },
  { id: 'featured', label: 'Featured', icon: Star },
  { id: 'recent', label: 'Recent', icon: Clock }
]
export default function CategoryTabs() {
  const [activeCategory, setActiveCategory] = useState('all')
  return (
    <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
      <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-gray-800/50 border border-gray-700">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <TabsTrigger
              key={category.id}
              value={category.id}
              className="flex items-center space-x-2 text-gray-300 data-[state=active]:text-white data-[state=active]:bg-purple-600"
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{category.label}</span>
            </TabsTrigger>
          )
        })}
      </TabsList>
    </Tabs>
  )
}