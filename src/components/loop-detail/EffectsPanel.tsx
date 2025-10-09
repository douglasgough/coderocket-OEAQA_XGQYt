import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Slider } from '../ui/slider'
import { Button } from '../ui/button'
import { Switch } from '../ui/switch'
import { Zap, RotateCcw } from 'lucide-react'
export default function EffectsPanel() {
  const [reverb, setReverb] = useState([25])
  const [delay, setDelay] = useState([15])
  const [distortion, setDistortion] = useState([0])
  const [filter, setFilter] = useState([50])
  const [pitch, setPitch] = useState([0])
  const [effectsEnabled, setEffectsEnabled] = useState(false)
  const resetEffects = () => {
    setReverb([25])
    setDelay([15])
    setDistortion([0])
    setFilter([50])
    setPitch([0])
  }
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-white">
          <div className="flex items-center">
            <Zap className="mr-2 h-5 w-5 text-yellow-400" />
            Effects Processing
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Enable Effects</span>
              <Switch checked={effectsEnabled} onCheckedChange={setEffectsEnabled} />
            </div>
            <Button variant="ghost" size="sm" onClick={resetEffects} className="text-gray-400 hover:text-white">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-gray-300">Reverb</label>
              <span className="text-sm text-gray-400">{reverb[0]}%</span>
            </div>
            <Slider
              value={reverb}
              onValueChange={setReverb}
              max={100}
              step={1}
              disabled={!effectsEnabled}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-gray-300">Delay</label>
              <span className="text-sm text-gray-400">{delay[0]}%</span>
            </div>
            <Slider
              value={delay}
              onValueChange={setDelay}
              max={100}
              step={1}
              disabled={!effectsEnabled}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-gray-300">Distortion</label>
              <span className="text-sm text-gray-400">{distortion[0]}%</span>
            </div>
            <Slider
              value={distortion}
              onValueChange={setDistortion}
              max={100}
              step={1}
              disabled={!effectsEnabled}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-gray-300">Filter</label>
              <span className="text-sm text-gray-400">{filter[0]}%</span>
            </div>
            <Slider
              value={filter}
              onValueChange={setFilter}
              max={100}
              step={1}
              disabled={!effectsEnabled}
              className="w-full"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-gray-300">Pitch Shift</label>
              <span className="text-sm text-gray-400">{pitch[0] > 0 ? '+' : ''}{pitch[0]} semitones</span>
            </div>
            <Slider
              value={pitch}
              onValueChange={setPitch}
              max={12}
              min={-12}
              step={1}
              disabled={!effectsEnabled}
              className="w-full"
            />
          </div>
        </div>
        <div className="flex justify-center">
          <Button 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            disabled={!effectsEnabled}
          >
            Apply Effects
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}