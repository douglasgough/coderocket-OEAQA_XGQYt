import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Download, Crown, FileAudio, Zap } from 'lucide-react'
interface DownloadOptionsProps {
  loop: {
    downloads: string
  }
}
export default function DownloadOptions({ loop }: DownloadOptionsProps) {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Download className="mr-2 h-5 w-5 text-green-400" />
          Download Options
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center text-gray-400 text-sm mb-4">
          {loop.downloads} downloads
        </div>
        <div className="space-y-3">
          <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
            <Download className="mr-2 h-4 w-4" />
            Download MP3 (320kbps)
          </Button>
          <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
            <FileAudio className="mr-2 h-4 w-4" />
            Download WAV (Lossless)
          </Button>
          <Button variant="outline" className="w-full border-yellow-600 text-yellow-300 hover:bg-yellow-900/20">
            <Crown className="mr-2 h-4 w-4" />
            Download Stems (Pro)
          </Button>
          <Button variant="outline" className="w-full border-blue-600 text-blue-300 hover:bg-blue-900/20">
            <Zap className="mr-2 h-4 w-4" />
            Download MIDI (Pro)
          </Button>
        </div>
        <div className="text-xs text-gray-500 text-center mt-4">
          Commercial license included with all downloads
        </div>
      </CardContent>
    </Card>
  )
}