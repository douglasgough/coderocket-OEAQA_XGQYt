import BrowseHeader from '../components/browse/BrowseHeader'
import SearchFilters from '../components/browse/SearchFilters'
import LoopGrid from '../components/browse/LoopGrid'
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
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <SearchFilters />
            </div>
            <div className="lg:col-span-3">
              <LoopGrid />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}