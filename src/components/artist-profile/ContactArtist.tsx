import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Mail, MessageCircle, Briefcase } from 'lucide-react'
interface ContactArtistProps {
  artist: {
    name: string
    displayName: string
  }
}
export default function ContactArtist({ artist }: ContactArtistProps) {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Mail className="mr-2 h-5 w-5 text-green-400" />
          Contact Artist
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
          <Mail className="mr-2 h-4 w-4" />
          Send Message
        </Button>
        <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
          <MessageCircle className="mr-2 h-4 w-4" />
          Start Chat
        </Button>
        <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
          <Briefcase className="mr-2 h-4 w-4" />
          Collaboration Request
        </Button>
        <div className="text-xs text-gray-500 text-center mt-4">
          Response time: Usually within 24 hours
        </div>
      </CardContent>
    </Card>
  )
}