import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Settings, User, Shield, CreditCard, ArrowRight } from 'lucide-react'
export default function AccountSettings() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Settings className="mr-2 h-5 w-5 text-gray-400" />
          Account
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button variant="ghost" className="w-full justify-between text-gray-300 hover:bg-gray-800 hover:text-white">
          <div className="flex items-center">
            <User className="mr-3 h-4 w-4" />
            Profile Settings
          </div>
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button variant="ghost" className="w-full justify-between text-gray-300 hover:bg-gray-800 hover:text-white">
          <div className="flex items-center">
            <Shield className="mr-3 h-4 w-4" />
            Privacy & Security
          </div>
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button variant="ghost" className="w-full justify-between text-gray-300 hover:bg-gray-800 hover:text-white">
          <div className="flex items-center">
            <CreditCard className="mr-3 h-4 w-4" />
            Billing & Payments
          </div>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}