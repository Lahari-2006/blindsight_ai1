import React, { useRef, useState, useEffect } from 'react'

export default function WebcamCapture({ onCapture }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [active, setActive] = useState(false)
  const [error, setError] = useState('')

  const startCamera = async () => {
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setActive(true)
    } catch (e) {
      setError('Could not access webcam. Please allow camera permissions.')
    }
  }

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    setActive(false)
  }

  useEffect(() => () => stopCamera(), [])

  const capture = () => {
    const video = videoRef.current
    if (!video) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0)
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], `capture-${Date.now()}.jpg`, { type: 'image/jpeg' })
        onCapture(file)
        stopCamera()
      }
    }, 'image/jpeg', 0.9)
  }

  return (
    <div className="card rounded-2xl p-6">
      {error && <p className="text-red-400 mb-3">{error}</p>}
      {active ? (
        <div className="space-y-4">
          <video ref={videoRef} autoPlay playsInline className="w-full rounded-xl bg-black" />
          <div className="flex gap-3">
            <button
              onClick={capture}
              className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-navy-900 font-bold py-3 rounded-xl"
            >
              Capture Photo
            </button>
            <button
              onClick={stopCamera}
              className="px-4 py-3 rounded-xl border border-gray-500 text-gray-300 hover:bg-white/5"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={startCamera}
          className="w-full border-2 border-dashed border-cyan-400/40 hover:border-cyan-400 rounded-xl py-10 text-center text-gray-300 hover:text-cyan-400 transition"
        >
          📷 Open Webcam
        </button>
      )}
    </div>
  )
}
