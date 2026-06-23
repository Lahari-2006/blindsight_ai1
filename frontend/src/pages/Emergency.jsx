import React from 'react'

const EMERGENCY_NUMBER = '112' // National emergency helpline (configurable)

export default function Emergency() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2 text-red-400">Emergency Mode</h1>
      <p className="text-gray-400 mb-8">
        If you feel unsafe or need immediate assistance, use the options below.
      </p>

      <div className="card rounded-2xl p-8 mb-6 text-center border-red-500/30">
        <p className="text-gray-300 mb-2">Emergency Contact Number</p>
        <p className="text-4xl font-extrabold text-red-400 mb-6">{EMERGENCY_NUMBER}</p>
        <a
          href={`tel:${EMERGENCY_NUMBER}`}
          className="inline-block bg-red-500 hover:bg-red-400 text-white font-bold text-lg px-8 py-4 rounded-xl transition"
        >
          📞 Quick Call
        </a>
      </div>

      <div className="card rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Safety Instructions</h2>
        <ul className="space-y-3 text-gray-300 list-disc list-inside">
          <li>Stop moving and stand still in a safe spot.</li>
          <li>Use your cane or guide dog to check the immediate area.</li>
          <li>Call a trusted contact or emergency services if needed.</li>
          <li>Speak clearly and state your location if you know it.</li>
          <li>Ask nearby people for help if you hear them.</li>
        </ul>
      </div>

      <div className="card rounded-2xl p-6">
        <h2 className="text-xl font-bold mb-3">Coming Soon</h2>
        <p className="text-gray-400">
          Future versions will support live location sharing, automatic emergency
          contact alerts, and direct integration with local emergency services.
        </p>
      </div>
    </div>
  )
}
