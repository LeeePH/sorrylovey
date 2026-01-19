'use client'

import { useEffect, useState } from 'react'

export default function FlowerBouquet() {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  const flowers = [
    { id: 1, rotation: -25, xOffset: -40, delay: 0 },
    { id: 2, rotation: -10, xOffset: -20, delay: 0.1 },
    { id: 3, rotation: 0, xOffset: 0, delay: 0.2 },
    { id: 4, rotation: 10, xOffset: 20, delay: 0.1 },
    { id: 5, rotation: 25, xOffset: 40, delay: 0 },
  ]

  return (
    <div className="relative w-full h-96 flex items-center justify-center overflow-hidden">
      <style>{`
        @keyframes floatUp {
          0% {
            opacity: 0;
            transform: translateY(80px) scale(0.8);
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-100px) scale(1);
          }
        }
        
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
        }
        
        .flower-stem {
          animation: floatUp 3s ease-out infinite;
        }
        
        .sparkle {
          animation: sparkle 1.5s ease-in-out infinite;
        }
      `}</style>

      {flowers.map((flower) => (
        <div
          key={flower.id}
          className="absolute"
          style={{
            animation: animate ? `floatUp 3s ease-out forwards` : 'none',
            animationDelay: `${flower.delay}s`,
            transform: `translateX(${flower.xOffset}px) rotate(${flower.rotation}deg)`,
          }}
        >
          <div className="relative">
            {/* Rose flower */}
            <div className="text-4xl">🌹</div>
            
            {/* Sparkles around flowers */}
            <div
              className="sparkle absolute -top-2 -left-3 text-yellow-300"
              style={{ animation: `sparkle 1.5s ease-in-out infinite`, animationDelay: `${flower.delay}s` }}
            >
              ✨
            </div>
            <div
              className="sparkle absolute -bottom-2 -right-3 text-yellow-300"
              style={{ animation: `sparkle 1.5s ease-in-out infinite`, animationDelay: `${flower.delay + 0.3}s` }}
            >
              ✨
            </div>
          </div>
        </div>
      ))}

      {/* Center bouquet message */}
      <div
        className="absolute text-center opacity-0 transition-opacity duration-500"
        style={{ animation: animate ? `fadeIn 0.6s ease-out 2.5s forwards` : 'none' }}
      >
        <style>{`
          @keyframes fadeIn {
            to {
              opacity: 1;
            }
          }
        `}</style>
        <p className="text-xl font-serif text-primary">Thank you for your love and forgiveness</p>
      </div>
    </div>
  )
}
