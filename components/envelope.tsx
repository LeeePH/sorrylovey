'use client';

import React, { useRef, useEffect, useState } from 'react'

interface EnvelopeProps {
  onClick: () => void
}

export default function Envelope({ onClick }: EnvelopeProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [hasOpened, setHasOpened] = useState(false)

  const handleClick = () => {
    if (!hasOpened) {
      setHasOpened(true)
      onClick()
      // Auto-play voice message when envelope opens
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().catch((error) => {
            console.log('[v0] Audio autoplay prevented:', error)
          })
        }
      }, 100)
    }
  }

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer perspective w-full max-w-xs h-64 md:h-80"
      style={{
        perspective: '1000px',
      }}
    >
      <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2804/2804-preview.mp3" />
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes envelopeFlip {
          0% {
            transform: rotateX(0deg) rotateY(0deg) scale(1);
          }
          50% {
            transform: rotateX(20deg) rotateY(0deg) scale(1.02);
          }
          100% {
            transform: rotateX(0deg) rotateY(0deg) scale(1);
          }
        }

        @keyframes floodOpen {
          0% {
            clip-path: polygon(0 0, 100% 0, 50% 50%, 0 0);
          }
          100% {
            clip-path: polygon(0 -50%, 100% -50%, 100% 50%, 0 50%);
          }
        }

        .envelope-container {
          animation: float 3s ease-in-out infinite;
        }

        .envelope-container:hover {
          filter: drop-shadow(0 20px 40px rgba(220, 38, 38, 0.2));
        }

        .envelope-main {
          position: relative;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #fef3f8 0%, #fff5f7 100%);
          border-radius: 0.5rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          transform-style: preserve-3d;
          border: 2px solid #e9d5d8;
          overflow: hidden;
        }

        .envelope-flap {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 50%;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          clip-path: polygon(0 0, 100% 0, 50% 100%, 0 100%);
          transform-origin: top center;
          transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          z-index: 2;
        }

        .envelope-container:hover .envelope-flap {
          transform: rotateX(180deg);
          clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
        }

        .envelope-line {
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #dc2626, transparent);
          z-index: 1;
        }

        .envelope-content {
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          bottom: 0;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-serif;
          font-size: 1.5rem;
          color: #991b1b;
          font-weight: bold;
          z-index: 0;
        }

        .envelope-icon {
          font-size: 3rem;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.8;
          }
          50% {
            opacity: 1;
          }
        }

        .text-hint {
          position: absolute;
          bottom: -40px;
          left: 0;
          right: 0;
          text-center;
          font-size: 0.875rem;
          color: #999;
          font-family: sans-serif;
          opacity: 0;
          animation: fadeInUp 1s ease-out 1s forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="envelope-container relative w-full h-full">
        <div className="envelope-main">
          <div className="envelope-flap" />
          <div className="envelope-line" />
          <div className="envelope-content">
            <span className="envelope-icon">✉️</span>
          </div>
        </div>
        <div className="text-hint">Click to open</div>
      </div>
    </div>
  )
}
