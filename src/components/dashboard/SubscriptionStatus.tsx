import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Crown, Calendar, ArrowRight } from 'lucide-react'
export default function SubscriptionStatus() {
  return (
    <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-500/50">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Crown className="mr-2 h-5 w-5 text-yellow-400" />
          Producer Plan
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-300">Downloads this month</span>
            <span className="text-white font-medium">47 / ∞</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full w-1/3"></div>
          </div>
        </div>
        <div className="flex items-center text-sm text-gray-300">
          <Calendar className="mr-2 h-4 w-4" />
          Renews on March 15, 2024
        </div>
        <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
          Manage Subscription
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}