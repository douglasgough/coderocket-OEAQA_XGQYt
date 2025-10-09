interface WaveformPreviewProps {
  waveform: number[]
  height?: number
  className?: string
}
export default function WaveformPreview({ waveform, height = 40, className = "" }: WaveformPreviewProps) {
  return (
    <div className={`flex items-end justify-between space-x-0.5 ${className}`} style={{ height }}>
      {waveform.map((amplitude, index) => (
        <div
          key={index}
          className="bg-gradient-to-t from-purple-500 to-pink-500 rounded-sm flex-1 min-w-0"
          style={{ height: `${amplitude * 100}%` }}
        />
      ))}
    </div>
  )
}