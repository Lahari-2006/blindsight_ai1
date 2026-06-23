import React, { useState, useEffect } from 'react'
import WebcamCapture from '../components/WebcamCapture.jsx'
import ResultCard from '../components/ResultCard.jsx'
import { analyzeImage } from '../services/api.js'
import { useSettings } from '../context/SettingsContext.jsx'

export default function Analysis() {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const { language, speak } = useSettings()

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const handleFileChange = (e) => {
    const f = e.target.files?.[0]
    if (f) {
      setFile(f)
      setResult(null)
      setError('')
    }
  }

  const handleCapture = (capturedFile) => {
    setFile(capturedFile)
    setResult(null)
    setError('')
  }

  const handleAnalyze = async () => {
    if (!file) return
    setLoading(true)
    setError('')
    try {
      const data = await analyzeImage(file)
      setResult(data)
      const guidanceText = data.guidance?.[language] || data.guidance?.english
      speak(guidanceText, language)
    } catch (e) {
      setError(
        e.response?.data?.detail || 'Analysis failed. Please check your connection and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Analyze Your Surroundings</h1>
      <p className="text-gray-400 mb-8">Upload a photo or capture one with your webcam to get instant guidance.</p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="card rounded-2xl p-6">
            <label className="block text-sm uppercase text-gray-400 mb-3">Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-cyan-500 file:text-navy-900 file:font-semibold hover:file:bg-cyan-400 cursor-pointer"
            />
          </div>

          <WebcamCapture onCapture={handleCapture} />

          {previewUrl && (
            <div className="card rounded-2xl p-4">
              <img src={previewUrl} alt="Selected preview" className="w-full rounded-xl max-h-80 object-contain" />
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:bg-gray-600 disabled:cursor-not-allowed text-navy-900 font-bold text-lg py-4 rounded-xl transition"
          >
            {loading ? 'Analyzing...' : 'Analyze Image'}
          </button>

          {error && <p className="text-red-400">{error}</p>}
        </div>

        <div>
          {result ? (
            <ResultCard result={result} language={language} />
          ) : (
            <div className="card rounded-2xl p-10 text-center text-gray-400 h-full flex items-center justify-center">
              Analysis results will appear here.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
