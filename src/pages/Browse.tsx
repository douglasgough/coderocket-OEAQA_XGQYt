import BrowseHeader from '../components/browse/BrowseHeader'
import CategoryTabs from '../components/browse/CategoryTabs'
import FilterPanel from '../components/browse/FilterPanel'
import LoopGrid from '../components/browse/LoopGrid'
import FeaturedCollections from '../components/browse/FeaturedCollections'
import TrendingLoops from '../components/browse/TrendingLoops'
import Footer from '../components/Footer'
export default function Browse() {
  return (
    <>
      <BrowseHeader />
      <main className="min-h-screen bg-black">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Browse & Discover
            </h1>
            <p className="text-gray-300 text-lg">
              Explore thousands of premium loops from underground artists worldwide
            </p>
          </div>
          <CategoryTabs />
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
            <div className="lg:col-span-1">
              <FilterPanel />
            </div>
            <div className="lg:col-span-3 space-y-12">
              <LoopGrid />
              <FeaturedCollections />
              <TrendingLoops />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}