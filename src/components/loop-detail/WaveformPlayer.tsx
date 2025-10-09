import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Slider } from '../ui/slider'
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle } from 'lucide-react'
interface WaveformPlayerProps {
  loop: {
    title: string
    waveform: number[]
    duration: string
  }
}
export default function WaveformPlayer({ loop }: WaveformPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState([30])
  const [volume, setVolume] = useState([75])
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">Audio Player</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Waveform Visualization */}
        <div className="relative">
          <div className="flex items-end justify-between space-x-1 h-32 bg-gray-800/50 rounded-lg p-4">
            {loop.waveform.map((amplitude, index) => (
              <div
                key={index}
                className="bg-gradient-to-t from-purple-500 to-pink-500 rounded-sm flex-1 min-w-0 transition-all duration-200 hover:from-purple-400 hover:to-pink-400 cursor-pointer"
                style={{ height: `${amplitude * 100}%` }}
              />
            ))}
          </div>
          {/* Progress indicator */}
          <div 
            className="absolute top-4 bottom-4 w-0.5 bg-white/80 rounded-full"
            style={{ left: `${(currentTime[0] / 165) * 100}%` }}
          />
        </div>
        {/* Player Controls */}
        <div className="flex items-center justify-center space-x-4">
          <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700">
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700">
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full w-16 h-16"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </Button>
          <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700">
            <SkipForward className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-700">
            <Repeat className="h-4 w-4" />
          </Button>
        </div>
        {/* Time and Volume Controls */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-400">
              <span>0:{String(Math.floor(currentTime[0] / 60)).padStart(2, '0')}:{String(currentTime[0] % 60).padStart(2, '0')}</span>
              <span>{loop.duration}</span>
            </div>
            <Slider
              value={currentTime}
              onValueChange={setCurrentTime}
              max={165}
              step={1}
              className="w-full"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Volume2 className="h-4 w-4 text-gray-400" />
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="w-32"
            />
            <span className="text-sm text-gray-400 w-8">{volume[0]}%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}