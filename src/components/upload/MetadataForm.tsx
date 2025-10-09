import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Label } from '../ui/label'
import { FileText } from 'lucide-react'
export default function MetadataForm() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <FileText className="mr-2 h-5 w-5 text-blue-400" />
          Loop Metadata
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-gray-300">Title *</Label>
            <Input 
              id="title"
              placeholder="Enter loop title"
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="genre" className="text-gray-300">Genre *</Label>
            <Select>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select genre" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="electronic">Electronic</SelectItem>
                <SelectItem value="hip-hop">Hip Hop</SelectItem>
                <SelectItem value="trap">Trap</SelectItem>
                <SelectItem value="ambient">Ambient</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="techno">Techno</SelectItem>
                <SelectItem value="dubstep">Dubstep</SelectItem>
                <SelectItem value="jazz">Jazz</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bpm" className="text-gray-300">BPM</Label>
            <Input 
              id="bpm"
              type="number"
              placeholder="120"
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="key" className="text-gray-300">Key</Label>
            <Select>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select key" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="c-major">C Major</SelectItem>
                <SelectItem value="c-minor">C Minor</SelectItem>
                <SelectItem value="d-major">D Major</SelectItem>
                <SelectItem value="d-minor">D Minor</SelectItem>
                <SelectItem value="e-major">E Major</SelectItem>
                <SelectItem value="e-minor">E Minor</SelectItem>
                <SelectItem value="f-major">F Major</SelectItem>
                <SelectItem value="f-minor">F Minor</SelectItem>
                <SelectItem value="g-major">G Major</SelectItem>
                <SelectItem value="g-minor">G Minor</SelectItem>
                <SelectItem value="a-major">A Major</SelectItem>
                <SelectItem value="a-minor">A Minor</SelectItem>
                <SelectItem value="b-major">B Major</SelectItem>
                <SelectItem value="b-minor">B Minor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="mood" className="text-gray-300">Mood</Label>
            <Select>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select mood" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="energetic">Energetic</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="chill">Chill</SelectItem>
                <SelectItem value="aggressive">Aggressive</SelectItem>
                <SelectItem value="melodic">Melodic</SelectItem>
                <SelectItem value="atmospheric">Atmospheric</SelectItem>
                <SelectItem value="uplifting">Uplifting</SelectItem>
                <SelectItem value="mysterious">Mysterious</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="environment" className="text-gray-300">Environment</Label>
            <Select>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select environment" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="urban">Urban</SelectItem>
                <SelectItem value="nature">Nature</SelectItem>
                <SelectItem value="space">Space</SelectItem>
                <SelectItem value="underground">Underground</SelectItem>
                <SelectItem value="futuristic">Futuristic</SelectItem>
                <SelectItem value="vintage">Vintage</SelectItem>
                <SelectItem value="industrial">Industrial</SelectItem>
                <SelectItem value="organic">Organic</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="description" className="text-gray-300">Description</Label>
          <Textarea 
            id="description"
            placeholder="Describe your loop, its inspiration, and how it can be used..."
            className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 min-h-[100px]"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="license" className="text-gray-300">License Type</Label>
            <Select>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select license" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="royalty-free">Royalty Free</SelectItem>
                <SelectItem value="exclusive">Exclusive</SelectItem>
                <SelectItem value="creative-commons">Creative Commons</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="price" className="text-gray-300">Price (USD)</Label>
            <Input 
              id="price"
              type="number"
              placeholder="9.99"
              step="0.01"
              className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}