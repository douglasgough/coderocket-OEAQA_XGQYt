import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Tag, X, Plus } from 'lucide-react'
const suggestedTags = [
  'synthwave', 'retro', 'neon', 'cyberpunk', '80s', 'electronic', 'ambient', 'atmospheric',
  'dark', 'energetic', 'chill', 'aggressive', 'melodic', 'uplifting', 'mysterious',
  'urban', 'nature', 'space', 'underground', 'futuristic', 'vintage', 'industrial'
]
const popularTags = [
  'trap', 'hip-hop', 'house', 'techno', 'dubstep', 'drum-and-bass', 'lo-fi', 'jazz',
  'rock', 'pop', 'classical', 'world', 'experimental', 'minimal', 'progressive'
]
export default function TaggingInterface() {
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [customTag, setCustomTag] = useState('')
  const addTag = (tag: string) => {
    if (!selectedTags.includes(tag) && selectedTags.length < 10) {
      setSelectedTags([...selectedTags, tag])
    }
  }
  const removeTag = (tag: string) => {
    setSelectedTags(selectedTags.filter(t => t !== tag))
  }
  const addCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim()) && selectedTags.length < 10) {
      setSelectedTags([...selectedTags, customTag.trim()])
      setCustomTag('')
    }
  }
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addCustomTag()
    }
  }
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Tag className="mr-2 h-5 w-5 text-green-400" />
          Tags & Categories
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Selected Tags */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-300">Selected Tags ({selectedTags.length}/10)</h4>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setSelectedTags([])}
              className="border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              Clear All
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px] p-3 bg-gray-800/50 rounded-lg">
            {selectedTags.length === 0 ? (
              <span className="text-gray-500 text-sm">No tags selected</span>
            ) : (
              selectedTags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-purple-600/20 text-purple-300 pr-1">
                  {tag}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTag(tag)}
                    className="ml-1 h-4 w-4 p-0 hover:bg-transparent"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))
            )}
          </div>
        </div>
        {/* Custom Tag Input */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-300">Add Custom Tag</h4>
          <div className="flex space-x-2">
            <Input
              value={customTag}
              onChange={(e) => setCustomTag(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter custom tag..."
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            />
            <Button 
              onClick={addCustomTag}
              disabled={!customTag.trim() || selectedTags.length >= 10}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {/* Suggested Tags */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-300">Suggested Tags</h4>
          <div className="flex flex-wrap gap-2">
            {suggestedTags.map((tag) => (
              <Button
                key={tag}
                variant="outline"
                size="sm"
                onClick={() => addTag(tag)}
                disabled={selectedTags.includes(tag) || selectedTags.length >= 10}
                className="border-gray-600 text-gray-300 hover:bg-gray-800 disabled:opacity-50"
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>
        {/* Popular Tags */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-300">Popular Tags</h4>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <Button
                key={tag}
                variant="outline"
                size="sm"
                onClick={() => addTag(tag)}
                disabled={selectedTags.includes(tag) || selectedTags.length >= 10}
                className="border-gray-600 text-gray-300 hover:bg-gray-800 disabled:opacity-50"
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>
        {selectedTags.length >= 10 && (
          <div className="p-3 bg-yellow-900/20 border border-yellow-700/50 rounded-lg">
            <p className="text-sm text-yellow-300">
              Maximum of 10 tags reached. Remove some tags to add new ones.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}