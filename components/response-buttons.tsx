'use client'

import { useState } from 'react'

interface ResponseButtonsProps {
  onResponse: (response: 'yes' | 'no') => void
}

export default function ResponseButtons({ onResponse }: ResponseButtonsProps) {
  const [hoveredButton, setHoveredButton] = useState<'yes' | 'no' | null>(null)

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <button
        onClick={() => onResponse('yes')}
        onMouseEnter={() => setHoveredButton('yes')}
        onMouseLeave={() => setHoveredButton(null)}
        className="px-8 py-3 bg-primary text-white font-serif text-lg rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
      >
        Yes
      </button>
      <button
        onClick={() => onResponse('no')}
        onMouseEnter={() => setHoveredButton('no')}
        onMouseLeave={() => setHoveredButton(null)}
        className="px-8 py-3 bg-accent text-white font-serif text-lg rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
      >
        No
      </button>
    </div>
  )
}
