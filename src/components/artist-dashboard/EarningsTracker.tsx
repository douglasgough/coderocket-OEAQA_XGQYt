import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { DollarSign, TrendingUp, Calendar, Download } from 'lucide-react'
const earningsData = [
  {
    month: "January 2024",
    amount: "$2,847",
    change: "+18.7%",
    downloads: "12,456"
  },
  {
    month: "December 2023",
    amount: "$2,398",
    change: "+12.3%",
    downloads: "10,892"
  },
  {
    month: "November 2023",
    amount: "$2,134",
    change: "+8.9%",
    downloads: "9,567"
  }
]
export default function EarningsTracker() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-white">
          <div className="flex items-center">
            <DollarSign className="mr-2 h-5 w-5 text-green-400" />
            Earnings & Royalties
          </div>
          <Button variant="outline" size="sm" className="border-gray-600 text-gray-300 hover:bg-gray-800">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-4 rounded-lg border border-green-700/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-400 font-medium">Current Balance</span>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">$8,379</div>
          <div className="text-sm text-green-400">Available for withdrawal</div>
        </div>
        <div className="space-y-4">
          <h3 className="font-medium text-white">Recent Earnings</h3>
          {earningsData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="font-medium text-white">{item.month}</div>
                  <div className="text-sm text-gray-400">{item.downloads} downloads</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-white">{item.amount}</div>
                <div className="text-sm text-green-400">{item.change}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
            Request Payout
          </Button>
          <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-800">
            View Payment History
          </Button>
        </div>
        <div className="text-xs text-gray-500 text-center">
          Next payout: February 1st, 2024
        </div>
      </CardContent>
    </Card>
  )
}