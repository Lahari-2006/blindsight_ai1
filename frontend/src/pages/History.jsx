import React, { useEffect, useState } from 'react'
import { fetchHistory, deleteHistoryById } from '../services/api.js'

const riskColors = {
  HIGH: 'text-red-400',
  MEDIUM: 'text-yellow-400',
  LOW: 'text-green-400',
}

export default function History() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const data = await fetchHistory()
      setItems(data)
    } catch (e) {
      setError('Could not load history. Please check your backend connection.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleDelete = async (id) => {
    try {
      await deleteHistoryById(id)
      setItems((prev) => prev.filter((i) => i.id !== id))
    } catch (e) {
      setError('Failed to delete record.')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Analysis History</h1>
      <p className="text-gray-400 mb-8">Review your past surroundings analyses.</p>

      {loading && <p className="text-gray-400">Loading history...</p>}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && items.length === 0 && (
        <div className="card rounded-2xl p-10 text-center text-gray-400">
          No analysis history yet. Run an analysis to see it here.
        </div>
      )}

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="card rounded-2xl p-5 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`font-bold ${riskColors[item.risk_level] || 'text-gray-300'}`}>
                  {item.risk_level} RISK
                </span>
                <span className="text-gray-500 text-sm">
                  {new Date(item.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="text-gray-200 mb-2">{item.context}</p>
              <p className="text-cyan-400 text-sm font-semibold">
                Safe direction: {item.safe_direction}
              </p>
              {item.hazards?.length > 0 && (
                <p className="text-gray-400 text-sm mt-1">
                  Hazards: {item.hazards.join(', ')}
                </p>
              )}
            </div>
            <button
              onClick={() => handleDelete(item.id)}
              className="text-red-400 hover:text-red-300 text-sm font-medium shrink-0"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
