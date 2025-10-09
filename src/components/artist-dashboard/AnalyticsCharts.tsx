import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { BarChart3, TrendingUp, Calendar } from 'lucide-react'
// Mock chart data - in a real app this would come from a charting library
const ChartPlaceholder = ({ title, color }: { title: string; color: string }) => (
  <div className="h-64 bg-gray-800/50 rounded-lg flex items-center justify-center">
    <div className="text-center">
      <div className={`w-16 h-16 ${color} rounded-lg mx-auto mb-4 flex items-center justify-center`}>
        <BarChart3 className="h-8 w-8 text-white" />
      </div>
      <p className="text-gray-400">{title} Chart</p>
      <p className="text-sm text-gray-500">Interactive chart would appear here</p>
    </div>
  </div>
)
export default function AnalyticsCharts() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <BarChart3 className="mr-2 h-5 w-5 text-green-400" />
          Analytics Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="downloads" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-800/50 border border-gray-700">
            <TabsTrigger value="downloads" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-purple-600">
              Downloads
            </TabsTrigger>
            <TabsTrigger value="listens" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-purple-600">
              Listens
            </TabsTrigger>
            <TabsTrigger value="earnings" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-purple-600">
              Earnings
            </TabsTrigger>
          </TabsList>
          <TabsContent value="downloads" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-white">Download Analytics</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>Last 30 days</span>
                </div>
              </div>
              <ChartPlaceholder title="Downloads Over Time" color="bg-blue-600" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Total Downloads</span>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">45,234</div>
                  <div className="text-sm text-green-400">+12.5% from last month</div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Avg. Daily Downloads</span>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">1,508</div>
                  <div className="text-sm text-green-400">+8.2% from last month</div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="listens" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-white">Listen Analytics</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>Last 30 days</span>
                </div>
              </div>
              <ChartPlaceholder title="Listens Over Time" color="bg-green-600" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Total Listens</span>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">890,456</div>
                  <div className="text-sm text-green-400">+15.3% from last month</div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Avg. Listen Duration</span>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">2:34</div>
                  <div className="text-sm text-green-400">+5.1% from last month</div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="earnings" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-white">Earnings Analytics</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>Last 30 days</span>
                </div>
              </div>
              <ChartPlaceholder title="Earnings Over Time" color="bg-yellow-600" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Total Earnings</span>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">$2,847</div>
                  <div className="text-sm text-green-400">+18.7% from last month</div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Avg. Per Loop</span>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">$60.57</div>
                  <div className="text-sm text-green-400">+12.3% from last month</div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}