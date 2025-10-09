import { useParams } from 'react-router-dom'
import ArtistProfileHeader from '../components/artist-profile/ArtistProfileHeader'
import ArtistBanner from '../components/artist-profile/ArtistBanner'
import FollowButton from '../components/artist-profile/FollowButton'
import ArtistStats from '../components/artist-profile/ArtistStats'
import PortfolioGrid from '../components/artist-profile/PortfolioGrid'
import ContactArtist from '../components/artist-profile/ContactArtist'
import Footer from '../components/Footer'
// Mock data - in a real app this would come from an API
const getArtistByName = (name: string) => {
  const artists = {
    'SynthWave': {
      name: 'SynthWave',
      displayName: 'SynthWave',
      bio: 'Creating atmospheric electronic soundscapes that blend retro aesthetics with modern production techniques. Specializing in synthwave, ambient, and experimental electronic music with over 8 years of experience in the underground scene.',
      image: 'https://picsum.photos/id/91/400/400',
      bannerImage: 'https://picsum.photos/id/92/1200/400',
      location: 'Los Angeles, CA',
      joinDate: '2016-03-15',
      genres: ['Synthwave', 'Electronic', 'Ambient', 'Retrowave'],
      stats: {
        loops: 47,
        followers: 12500,
        totalPlays: 890000,
        downloads: 45000
      },
      socialLinks: {
        website: 'https://synthwave.com',
        instagram: '@synthwave_official',
        twitter: '@synthwave_music'
      }
    },
    'BeatMaker': {
      name: 'BeatMaker',
      displayName: 'BeatMaker',
      bio: 'Underground hip hop producer crafting raw, authentic beats that capture the essence of street culture. Known for innovative sampling techniques and hard-hitting drum patterns.',
      image: 'https://picsum.photos/id/93/400/400',
      bannerImage: 'https://picsum.photos/id/94/1200/400',
      location: 'Atlanta, GA',
      joinDate: '2018-07-22',
      genres: ['Hip Hop', 'Trap', 'Lo-Fi', 'Boom Bap'],
      stats: {
        loops: 32,
        followers: 8900,
        totalPlays: 560000,
        downloads: 28000
      },
      socialLinks: {
        website: 'https://beatmaker.com',
        instagram: '@beatmaker_hiphop',
        twitter: '@beatmaker_music'
      }
    },
    'DarkBeats': {
      name: 'DarkBeats',
      displayName: 'DarkBeats',
      bio: 'Exploring the darker side of electronic music with aggressive trap beats and atmospheric soundscapes. Pushing boundaries in modern beat production.',
      image: 'https://picsum.photos/id/95/400/400',
      bannerImage: 'https://picsum.photos/id/96/1200/400',
      location: 'Berlin, Germany',
      joinDate: '2017-11-08',
      genres: ['Trap', 'Dark Electronic', 'Industrial', 'Bass'],
      stats: {
        loops: 38,
        followers: 15200,
        totalPlays: 720000,
        downloads: 38000
      },
      socialLinks: {
        website: 'https://darkbeats.com',
        instagram: '@darkbeats_official',
        twitter: '@darkbeats_music'
      }
    }
  }
  return artists[name as keyof typeof artists] || artists['SynthWave']
}
export default function ArtistProfile() {
  const { name } = useParams()
  const artist = getArtistByName(name || 'SynthWave')
  return (
    <>
      <ArtistProfileHeader />
      <main className="min-h-screen bg-black">
        <ArtistBanner artist={artist} />
        <div className="container mx-auto px-4 py-8 space-y-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/4 space-y-6">
              <FollowButton artist={artist} />
              <ArtistStats artist={artist} />
              <ContactArtist artist={artist} />
            </div>
            <div className="lg:w-3/4">
              <PortfolioGrid artist={artist} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}