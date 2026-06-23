import React from 'react'

const riskColors = {
  HIGH: 'bg-red-500/20 text-red-400 border-red-500/40',
  MEDIUM: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
  LOW: 'bg-green-500/20 text-green-400 border-green-500/40',
}

const directionIcons = {
  LEFT: '⬅️',
  RIGHT: '➡️',
  FORWARD: '⬆️',
  STOP: '🛑',
}

export default function ResultCard({ result, language }) {
  if (!result) return null

  const guidanceText =
    result.guidance?.[language] || result.guidance?.english || ''

  return (
    <div className="card rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Analysis Result</h3>
        <span
          className={`px-4 py-1 rounded-full border font-bold ${
            riskColors[result.risk_level] || riskColors.LOW
          }`}
        >
          {result.risk_level} RISK
        </span>
      </div>

      <div>
        <h4 className="text-sm uppercase text-gray-400 mb-2">Context</h4>
        <p className="text-lg">{result.context}</p>
      </div>

      <div>
        <h4 className="text-sm uppercase text-gray-400 mb-2">Hazards Detected</h4>
        {result.hazards?.length ? (
          <div className="flex flex-wrap gap-2">
            {result.hazards.map((h, i) => (
              <span key={i} className="px-3 py-1 bg-navy-700 rounded-lg text-sm">
                {h}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No significant hazards detected.</p>
        )}
      </div>

      <div>
        <h4 className="text-sm uppercase text-gray-400 mb-2">Safe Direction</h4>
        <div className="flex items-center gap-3 text-2xl font-bold text-cyan-400">
          <span>{directionIcons[result.safe_direction] || '⬆️'}</span>
          <span>{result.safe_direction}</span>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <h4 className="text-sm uppercase text-gray-400 mb-2">Guidance</h4>
        <p className="text-lg">{guidanceText}</p>
      </div>
    </div>
  )
}
