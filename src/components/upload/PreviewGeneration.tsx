import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Switch } from '../ui/switch'
import { Label } from '../ui/label'
import { Play, BarChart3, Image, RefreshCw } from 'lucide-react'
export default function PreviewGeneration() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <BarChart3 className="mr-2 h-5 w-5 text-orange-400" />
          Preview Generation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Waveform Preview */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-300">Waveform Preview</h4>
            <div className="bg-gray-800/50 p-4 rounded-lg">
              <div className="flex items-end justify-between space-x-1 h-24 mb-4">
                {Array.from({ length: 32 }, (_, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-t from-purple-500 to-pink-500 rounded-sm flex-1 min-w-0"
                    style={{ height: `${Math.random() * 100}%` }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between">
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  <Play className="mr-2 h-3 w-3" />
                  Preview
                </Button>
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  <RefreshCw className="mr-2 h-3 w-3" />
                  Regenerate
                </Button>
              </div>
            </div>
          </div>
          {/* Cover Art */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-300">Cover Art</h4>
            <div className="bg-gray-800/50 p-4 rounded-lg">
              <div className="w-full h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg mb-4 flex items-center justify-center">
                <Image className="h-8 w-8 text-white" />
              </div>
              <div className="flex items-center justify-between">
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  Upload Custom
                </Button>
                <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                  Auto Generate
                </Button>
              </div>
            </div>
          </div>
        </div>
        {/* Preview Settings */}
        <div className="space-y-4">
          <h4 className="font-medium text-gray-300">Preview Settings</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <Label htmlFor="auto-waveform" className="text-gray-300">Auto-generate waveform</Label>
              <Switch id="auto-waveform" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <Label htmlFor="preview-length" className="text-gray-300">30-second preview</Label>
              <Switch id="preview-length" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <Label htmlFor="auto-cover" className="text-gray-300">Auto-generate cover art</Label>
              <Switch id="auto-cover" />
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <Label htmlFor="watermark" className="text-gray-300">Add watermark to preview</Label>
              <Switch id="watermark" defaultChecked />
            </div>
          </div>
        </div>
        {/* Preview Quality */}
        <div className="p-4 bg-blue-900/20 border border-blue-700/50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart3 className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Preview Quality</span>
          </div>
          <p className="text-sm text-blue-200">
            High-quality previews will be generated automatically. This may take a few minutes for larger files.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}