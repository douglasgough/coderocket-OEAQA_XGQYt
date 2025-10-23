import UploadHeader from '../components/upload/UploadHeader'
import DragDropUpload from '../components/upload/DragDropUpload'
import UploadProgress from '../components/upload/UploadProgress'
import BatchControls from '../components/upload/BatchControls'
import MetadataForm from '../components/upload/MetadataForm'
import TaggingInterface from '../components/upload/TaggingInterface'
import PreviewGeneration from '../components/upload/PreviewGeneration'
import SubmitSection from '../components/upload/SubmitSection'
export default function LoopUpload() {
  return (
    <div className="min-h-screen bg-black">
      <UploadHeader />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Upload New Loop</h1>
            <p className="text-gray-300 text-lg">
              Share your creativity with the Outsider Loops community
            </p>
          </div>
          <DragDropUpload />
            {/*<UploadProgress />*/}
            {/*<BatchControls />*/}
          <MetadataForm />
          <TaggingInterface />
          <PreviewGeneration />
          <SubmitSection />
        </div>
      </main>
    </div>
  )
}