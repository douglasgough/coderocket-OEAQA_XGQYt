import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Slider } from '../ui/slider'
import { Filter, RotateCcw } from 'lucide-react'
const moods = [
  'Dark', 'Energetic', 'Chill', 'Aggressive', 'Melodic', 'Atmospheric', 'Uplifting', 'Mysterious'
]
const environments = [
  'Urban', 'Nature', 'Space', 'Underground', 'Futuristic', 'Vintage', 'Industrial', 'Organic'
]
const textures = [
  'Smooth', 'Gritty', 'Clean', 'Distorted', 'Warm', 'Cold', 'Bright', 'Deep'
]
export default function FilterPanel() {
  const [selectedMoods, setSelectedMoods] = useState<string[]>([])
  const [selectedEnvironments, setSelectedEnvironments] = useState<string[]>([])
  const [selectedTextures, setSelectedTextures] = useState<string[]>([])
  const [bpmRange, setBpmRange] = useState([60, 180])
  const handleFilterChange = (
    item: string, 
    checked: boolean, 
    filterType: 'mood' | 'environment' | 'texture'
  ) => {
    const setters = {
      mood: setSelectedMoods,
      environment: setSelectedEnvironments,
      texture: setSelectedTextures
    }
    const getters = {
      mood: selectedMoods,
      environment: selectedEnvironments,
      texture: selectedTextures
    }
    const currentItems = getters[filterType]
    const setter = setters[filterType]
    if (checked) {
      setter([...currentItems, item])
    } else {
      setter(currentItems.filter(i => i !== item))
    }
  }
  const clearFilters = () => {
    setSelectedMoods([])
    setSelectedEnvironments([])
    setSelectedTextures([])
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
            <h3 className="font-medium text-white mb-3">Mood</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {moods.map((mood) => (
                <div key={mood} className="flex items-center space-x-2">
                  <Checkbox
                    id={mood}
                    checked={selectedMoods.includes(mood)}
                    onCheckedChange={(checked) => handleFilterChange(mood, checked as boolean, 'mood')}
                  />
                  <label htmlFor={mood} className="text-sm text-gray-300 cursor-pointer">
                    {mood}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-medium text-white mb-3">Environment</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {environments.map((env) => (
                <div key={env} className="flex items-center space-x-2">
                  <Checkbox
                    id={env}
                    checked={selectedEnvironments.includes(env)}
                    onCheckedChange={(checked) => handleFilterChange(env, checked as boolean, 'environment')}
                  />
                  <label htmlFor={env} className="text-sm text-gray-300 cursor-pointer">
                    {env}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-medium text-white mb-3">Texture</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {textures.map((texture) => (
                <div key={texture} className="flex items-center space-x-2">
                  <Checkbox
                    id={texture}
                    checked={selectedTextures.includes(texture)}
                    onCheckedChange={(checked) => handleFilterChange(texture, checked as boolean, 'texture')}
                  />
                  <label htmlFor={texture} className="text-sm text-gray-300 cursor-pointer">
                    {texture}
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