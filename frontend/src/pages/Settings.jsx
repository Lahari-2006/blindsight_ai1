import React from 'react'
import { useSettings } from '../context/SettingsContext.jsx'

const languages = [
  { value: 'english', label: 'English' },
  { value: 'telugu', label: 'తెలుగు (Telugu)' },
  { value: 'hindi', label: 'हिन्दी (Hindi)' },
]

export default function Settings() {
  const { language, setLanguage, voiceEnabled, setVoiceEnabled, speak } = useSettings()

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Settings</h1>
      <p className="text-gray-400 mb-8">Customize your language and voice preferences.</p>

      <div className="card rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Language</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {languages.map((l) => (
            <button
              key={l.value}
              onClick={() => setLanguage(l.value)}
              className={`py-3 rounded-xl font-medium transition ${
                language === l.value
                  ? 'bg-cyan-500 text-navy-900'
                  : 'bg-navy-700 text-gray-300 hover:bg-navy-600'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card rounded-2xl p-6">
        <h2 className="text-xl font-bold mb-4">Voice Assistance</h2>
        <div className="flex items-center justify-between">
          <p className="text-gray-300">Automatically speak guidance aloud</p>
          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`px-5 py-2 rounded-full font-bold transition ${
              voiceEnabled ? 'bg-green-500 text-navy-900' : 'bg-gray-600 text-gray-200'
            }`}
          >
            {voiceEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
        <button
          onClick={() => speak('This is a voice assistance test for BlindSight AI.', language)}
          className="mt-4 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
        >
          🔊 Test Voice
        </button>
      </div>
    </div>
  )
}
