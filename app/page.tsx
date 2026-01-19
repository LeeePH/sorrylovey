'use client'

import { useState, useEffect } from 'react'
import Envelope from '@/components/envelope'
import TypewriterText from '@/components/typewriter-text'
import ResponseButtons from '@/components/response-buttons'
import MusicPlayer from '@/components/music-player'
import FlowerBouquet from '@/components/flower-bouquet' // Declare the FlowerBouquet component

export default function ApologyPage() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const [typingComplete, setTypingComplete] = useState(false)
  const [response, setResponse] = useState<'yes' | 'no' | null>(null)

  const handleEnvelopeClick = () => {
    if (!envelopeOpen) {
      setEnvelopeOpen(true)
    }
  }

  const handleTypingComplete = () => {
    setTypingComplete(true)
  }

  const handleResponse = (answer: 'yes' | 'no') => {
    setResponse(answer)
  }

  const handleReset = () => {
    setEnvelopeOpen(false)
    setTypingComplete(false)
    setResponse(null)
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4" style={{
      backgroundImage: 'url(/pink-flowers-bg.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
    }}>
      <MusicPlayer />
      <div className="absolute inset-0 bg-white/40 pointer-events-none" />
      <div className="relative z-10 w-full max-w-2xl">
        {!envelopeOpen ? (
          <div className="flex flex-col items-center gap-6">
            <div className="text-center mb-4">
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-2">I'm Sorry</h1>
              <p className="text-muted-foreground text-lg">Click the envelope to open</p>
            </div>
            <Envelope onClick={handleEnvelopeClick} />
          </div>
        ) : !response ? (
          <div className="flex flex-col items-center gap-8">
            <div className="w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 backdrop-blur-sm">
              <TypewriterText onComplete={handleTypingComplete} />
              
              {typingComplete && (
                <div className="mt-10 pt-8 border-t border-primary/20">
                  <p className="text-center text-primary font-serif text-xl mb-6">
                    Will you forgive me?
                  </p>
                  <ResponseButtons onResponse={handleResponse} />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <div className="w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
              {response === 'yes' ? (
                <div className="space-y-4">
                  <div className="text-5xl mb-4">💕</div>
                  <h2 className="text-3xl md:text-4xl font-serif text-primary">Thank You</h2>
                  <p className="text-lg text-muted-foreground">
                    Your forgiveness means everything to me. I promise to be better.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-5xl mb-4">💔</div>
                  <h2 className="text-3xl md:text-4xl font-serif text-primary">I Understand</h2>
                  <p className="text-lg text-muted-foreground">
                    I respect your decision. I hope someday you'll give me another chance.
                  </p>
                </div>
              )}
              <button
                onClick={handleReset}
                className="mt-8 px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors font-serif"
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
