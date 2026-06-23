import React from 'react'
import { Link } from 'react-router-dom'

const features = [
  { icon: '⚠️', title: 'Hazard Detection', desc: 'Identifies vehicles, stairs, potholes, poles, and crowded or construction zones in real time.' },
  { icon: '🧭', title: 'Scene Understanding', desc: 'Goes beyond object lists — understands the actual situation around you.' },
  { icon: '🧠', title: 'Safe Navigation', desc: 'Recommends LEFT, RIGHT, FORWARD, or STOP with a clear reason.' },
  { icon: '🌐', title: 'Multilingual Guidance', desc: 'Get guidance in English, Telugu, and Hindi.' },
  { icon: '🔊', title: 'Voice Assistance', desc: 'Guidance is automatically spoken aloud in your chosen language.' },
  { icon: '🆘', title: 'Emergency Mode', desc: 'One tap access to emergency contacts and safety instructions.' },
]

export default function Home() {
  return (
    <div>
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <p className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-semibold mb-6">
          AI-Powered Accessibility Assistant
        </p>
        <h1 className="text-4xl sm:text-6xl font-extrabold mb-6 glow-cyan">
          Navigate the World, <span className="text-cyan-400">Safely</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          BlindSight AI uses real-time vision intelligence to help visually impaired users
          understand their surroundings, detect hazards, and move forward with confidence.
        </p>
        <Link
          to="/analysis"
          className="inline-block bg-cyan-500 hover:bg-cyan-400 text-navy-900 font-bold text-lg px-8 py-4 rounded-xl transition shadow-lg shadow-cyan-500/20"
        >
          Start Analysis →
        </Link>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
          Built for Real-World Safety
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card rounded-2xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="card rounded-2xl p-10">
          <h2 className="text-2xl font-bold mb-4">Ready to try it?</h2>
          <p className="text-gray-400 mb-6">
            Upload a photo or use your webcam — BlindSight AI will analyze it instantly.
          </p>
          <Link
            to="/analysis"
            className="inline-block bg-cyan-500 hover:bg-cyan-400 text-navy-900 font-bold px-6 py-3 rounded-xl transition"
          >
            Go to Analysis
          </Link>
        </div>
      </section>
    </div>
  )
}
