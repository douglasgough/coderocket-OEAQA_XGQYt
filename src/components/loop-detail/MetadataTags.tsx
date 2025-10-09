import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Tag, Info } from 'lucide-react'
interface MetadataTagsProps {
  loop: {
    mood: string
    environment: string
    texture: string
    tags: string[]
    genre: string
    bpm: number
    key: string
    duration: string
  }
}
export default function MetadataTags({ loop }: MetadataTagsProps) {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Info className="mr-2 h-5 w-5 text-blue-400" />
          Metadata & Tags
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-white mb-3">Technical Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Genre:</span>
                <span className="text-white">{loop.genre}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">BPM:</span>
                <span className="text-white">{loop.bpm}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Key:</span>
                <span className="text-white">{loop.key}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Duration:</span>
                <span className="text-white">{loop.duration}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-medium text-white mb-3">Characteristics</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Mood:</span>
                <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
                  {loop.mood}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Environment:</span>
                <Badge variant="secondary" className="bg-blue-600/20 text-blue-300">
                  {loop.environment}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Texture:</span>
                <Badge variant="secondary" className="bg-green-600/20 text-green-300">
                  {loop.texture}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-white mb-3 flex items-center">
            <Tag className="mr-2 h-4 w-4" />
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {loop.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}