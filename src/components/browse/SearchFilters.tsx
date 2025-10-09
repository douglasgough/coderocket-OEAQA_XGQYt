import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Slider } from '../ui/slider'
import { Filter, RotateCcw } from 'lucide-react'
const genres = [
  'Electronic', 'Hip Hop', 'Trap', 'Ambient', 'House', 'Techno', 'Dubstep', 'Jazz', 'Rock', 'Pop'
]
const moods = [
  'Dark', 'Energetic', 'Chill', 'Aggressive', 'Melodic', 'Atmospheric', 'Uplifting', 'Mysterious'
]
export default function SearchFilters() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [selectedMoods, setSelectedMoods] = useState<string[]>([])
  const [bpmRange, setBpmRange] = useState([60, 180])
  const handleGenreChange = (genre: string, checked: boolean) => {
    if (checked) {
      setSelectedGenres([...selectedGenres, genre])
    } else {
      setSelectedGenres(selectedGenres.filter(g => g !== genre))
    }
  }
  const handleMoodChange = (mood: string, checked: boolean) => {
    if (checked) {
      setSelectedMoods([...selectedMoods, mood])
    } else {
      setSelectedMoods(selectedMoods.filter(m => m !== mood))
    }
  }
  const clearFilters = () => {
    setSelectedGenres([])
    setSelectedMoods([])
    setBpmRange([60, 180])
  }
  return (
    <div className="space-y-6">
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-white">
            <div className="flex items-center">
              <Filter className="mr-2 h-5 w-5 text-purple-400" />
              Filters
            </div>
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-400 hover:text-white">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-medium text-white mb-3">BPM Range</h3>
            <div className="space-y-3">
              <Slider
                value={bpmRange}
                onValueChange={setBpmRange}
                max={200}
                min={60}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-400">
                <span>{bpmRange[0]} BPM</span>
                <span>{bpmRange[1]} BPM</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-medium text-white mb-3">Genres</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {genres.map((genre) => (
                <div key={genre} className="flex items-center space-x-2">
                  <Checkbox
                    id={genre}
                    checked={selectedGenres.includes(genre)}
                    onCheckedChange={(checked) => handleGenreChange(genre, checked as boolean)}
                  />
                  <label htmlFor={genre} className="text-sm text-gray-300 cursor-pointer">
                    {genre}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-medium text-white mb-3">Mood</h3>
            <div className="space-y-2">
              {moods.map((mood) => (
                <div key={mood} className="flex items-center space-x-2">
                  <Checkbox
                    id={mood}
                    checked={selectedMoods.includes(mood)}
                    onCheckedChange={(checked) => handleMoodChange(mood, checked as boolean)}
                  />
                  <label htmlFor={mood} className="text-sm text-gray-300 cursor-pointer">
                    {mood}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}