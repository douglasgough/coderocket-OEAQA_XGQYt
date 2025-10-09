import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { TrendingUp, TrendingDown, Music, Users, Play, Download, DollarSign } from 'lucide-react'
const performanceData = [
  {
    title: "Total Loops",
    value: "47",
    change: "+3",
    changeType: "increase",
    icon: Music,
    color: "text-purple-400"
  },
  {
    title: "Total Plays",
    value: "890K",
    change: "+12.5%",
    changeType: "increase",
    icon: Play,
    color: "text-green-400"
  },
  {
    title: "Downloads",
    value: "45K",
    change: "+8.2%",
    changeType: "increase",
    icon: Download,
    color: "text-blue-400"
  },
  {
    title: "Followers",
    value: "12.5K",
    change: "+156",
    changeType: "increase",
    icon: Users,
    color: "text-pink-400"
  },
  {
    title: "Monthly Earnings",
    value: "$2,847",
    change: "+15.3%",
    changeType: "increase",
    icon: DollarSign,
    color: "text-yellow-400"
  },
  {
    title: "Avg. Rating",
    value: "4.8",
    change: "-0.1",
    changeType: "decrease",
    icon: TrendingUp,
    color: "text-orange-400"
  }
]
export default function PerformanceOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {performanceData.map((item, index) => {
        const Icon = item.icon
        const isIncrease = item.changeType === "increase"
        return (
          <Card key={index} className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-400">{item.title}</p>
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${item.color}`} />
              </div>
              <div className="mt-4 flex items-center">
                {isIncrease ? (
                  <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-400 mr-1" />
                )}
                <span className={`text-sm font-medium ${isIncrease ? 'text-green-400' : 'text-red-400'}`}>
                  {item.change}
                </span>
                <span className="text-sm text-gray-400 ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}