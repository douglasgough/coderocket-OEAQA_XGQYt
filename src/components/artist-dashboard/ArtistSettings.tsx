import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Settings, User, Bell, Shield, CreditCard, HelpCircle } from 'lucide-react'
export default function ArtistSettings() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Settings className="mr-2 h-5 w-5 text-gray-400" />
          Settings & Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
          <User className="mr-3 h-4 w-4" />
          Profile Settings
        </Button>
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
          <Bell className="mr-3 h-4 w-4" />
          Notification Preferences
        </Button>
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
          <Shield className="mr-3 h-4 w-4" />
          Privacy & Security
        </Button>
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
          <CreditCard className="mr-3 h-4 w-4" />
          Payment Methods
        </Button>
        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
          <HelpCircle className="mr-3 h-4 w-4" />
          Help & Support
        </Button>
        <div className="pt-4 border-t border-gray-700">
          <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
            Update Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}