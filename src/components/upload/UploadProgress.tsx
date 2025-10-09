import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Progress } from '../ui/progress'
import { CheckCircle, Clock, AlertCircle } from 'lucide-react'
const uploadSteps = [
  { id: 1, name: 'File Upload', status: 'completed', progress: 100 },
  { id: 2, name: 'Audio Processing', status: 'in-progress', progress: 65 },
  { id: 3, name: 'Waveform Generation', status: 'pending', progress: 0 },
  { id: 4, name: 'Quality Check', status: 'pending', progress: 0 },
  { id: 5, name: 'Metadata Extraction', status: 'pending', progress: 0 }
]
export default function UploadProgress() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-400" />
      case 'in-progress':
        return <Clock className="h-5 w-5 text-yellow-400" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-400" />
      default:
        return <div className="h-5 w-5 rounded-full border-2 border-gray-600" />
    }
  }
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400'
      case 'in-progress':
        return 'text-yellow-400'
      case 'error':
        return 'text-red-400'
      default:
        return 'text-gray-400'
    }
  }
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">Upload Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {uploadSteps.map((step, index) => (
          <div key={step.id} className="flex items-center space-x-4">
            {getStatusIcon(step.status)}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-sm font-medium ${getStatusColor(step.status)}`}>
                  {step.name}
                </span>
                <span className="text-xs text-gray-400">{step.progress}%</span>
              </div>
              <Progress value={step.progress} className="h-2" />
            </div>
          </div>
        ))}
        <div className="mt-6 p-4 bg-blue-900/20 border border-blue-700/50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-blue-300">
              Processing 3 files... Estimated time remaining: 2 minutes
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}