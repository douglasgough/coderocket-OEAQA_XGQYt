import { useParams } from 'react-router-dom'
import LoopDetailHeader from '../components/loop-detail/LoopDetailHeader'
import LoopTitleInfo from '../components/loop-detail/LoopTitleInfo'
import WaveformPlayer from '../components/loop-detail/WaveformPlayer'
import EffectsPanel from '../components/loop-detail/EffectsPanel'
import MetadataTags from '../components/loop-detail/MetadataTags'
import DownloadOptions from '../components/loop-detail/DownloadOptions'
import ArtistSection from '../components/loop-detail/ArtistSection'
import SimilarLoops from '../components/loop-detail/SimilarLoops'
import Footer from '../components/Footer'
// Mock data - in a real app this would come from an API
const getLoopById = (id: string) => {
  const loops = {
    '1': {
      id: 1,
      title: "Neon Dreams",
      artist: "SynthWave",
      genre: "Electronic",
      mood: "Energetic",
      environment: "Futuristic",
      texture: "Bright",
      bpm: 128,
      duration: "2:45",
      key: "C Minor",
      image: "https://picsum.photos/id/1/400/400",
      waveform: [0.2, 0.8, 0.4, 0.9, 0.3, 0.7, 0.5, 0.6, 0.8, 0.2, 0.9, 0.4, 0.7, 0.3, 0.8, 0.5, 0.6, 0.9, 0.2, 0.7, 0.4, 0.8, 0.3, 0.6, 0.9, 0.1, 0.8, 0.5, 0.7, 0.4, 0.6, 0.8],
      description: "A pulsating synthwave loop that captures the essence of neon-lit cityscapes and retro-futuristic vibes.",
      tags: ["synthwave", "retro", "neon", "cyberpunk", "80s"],
      releaseDate: "2024-01-15",
      plays: "45.2K",
      downloads: "12.8K",
      likes: "3.4K"
    }
  }
  return loops[id as keyof typeof loops] || loops['1']
}
export default function LoopDetail() {
  const { id } = useParams()
  const loop = getLoopById(id || '1')
  return (
    <>
      <LoopDetailHeader />
      <main className="min-h-screen bg-black">
        <div className="container mx-auto px-4 py-8 space-y-8">
          <LoopTitleInfo loop={loop} />
          <WaveformPlayer loop={loop} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <EffectsPanel />
              <MetadataTags loop={loop} />
            </div>
            <div className="space-y-8">
              <DownloadOptions loop={loop} />
              <ArtistSection artist={loop.artist} />
            </div>
          </div>
          <SimilarLoops currentLoopId={loop.id} />
        </div>
      </main>
      <Footer />
    </>
  )
}