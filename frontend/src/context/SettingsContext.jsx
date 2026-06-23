import React, { createContext, useContext, useEffect, useState } from 'react'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem('blindsight_language') || 'english'
  )
  const [voiceEnabled, setVoiceEnabled] = useState(
    () => localStorage.getItem('blindsight_voice') !== 'off'
  )

  useEffect(() => {
    localStorage.setItem('blindsight_language', language)
  }, [language])

  useEffect(() => {
    localStorage.setItem('blindsight_voice', voiceEnabled ? 'on' : 'off')
  }, [voiceEnabled])

  const speak = (text, lang = language) => {
    if (!voiceEnabled || !text) return
    if (!('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const langMap = {
      english: 'en-US',
      telugu: 'te-IN',
      hindi: 'hi-IN',
    }
    utterance.lang = langMap[lang] || 'en-US'
    window.speechSynthesis.speak(utterance)
  }

  return (
    <SettingsContext.Provider
      value={{ language, setLanguage, voiceEnabled, setVoiceEnabled, speak }}
    >
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  return useContext(SettingsContext)
}
