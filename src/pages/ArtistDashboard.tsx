import ArtistDashboardHeader from '../components/artist-dashboard/ArtistDashboardHeader'
import PerformanceOverview from '../components/artist-dashboard/PerformanceOverview'
import UploadButton from '../components/artist-dashboard/UploadButton'
import LoopManagement from '../components/artist-dashboard/LoopManagement'
import AnalyticsCharts from '../components/artist-dashboard/AnalyticsCharts'
import EarningsTracker from '../components/artist-dashboard/EarningsTracker'
import ArtistSettings from '../components/artist-dashboard/ArtistSettings'
export default function ArtistDashboard() {
  return (
    <div className="min-h-screen bg-black">
      <ArtistDashboardHeader />
      <main className="container mx-auto px-4 py-6 space-y-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Artist Dashboard</h1>
            <p className="text-gray-400">Welcome back, SynthWave</p>
          </div>
          <UploadButton />
        </div>
        <PerformanceOverview />
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <LoopManagement />
            <AnalyticsCharts />
          </div>
          <div className="space-y-8">
            <EarningsTracker />
            <ArtistSettings />
          </div>
        </div>
      </main>
    </div>
  )
}