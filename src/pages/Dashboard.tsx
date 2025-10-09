import DashboardHeader from '../components/dashboard/DashboardHeader'
import WelcomeBanner from '../components/dashboard/WelcomeBanner'
import RecentlyPlayed from '../components/dashboard/RecentlyPlayed'
import RecommendedLoops from '../components/dashboard/RecommendedLoops'
import SubscriptionStatus from '../components/dashboard/SubscriptionStatus'
import QuickAccess from '../components/dashboard/QuickAccess'
import AccountSettings from '../components/dashboard/AccountSettings'
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black">
      <DashboardHeader />
      <main className="container mx-auto px-4 py-6 space-y-8">
        <WelcomeBanner />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <RecentlyPlayed />
            <RecommendedLoops />
          </div>
          <div className="space-y-8">
            <SubscriptionStatus />
            <QuickAccess />
            <AccountSettings />
          </div>
        </div>
      </main>
    </div>
  )
}