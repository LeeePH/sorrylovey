'use client'

import { useState, useEffect, useRef } from 'react'

interface TypewriterTextProps {
  onComplete: () => void
}

export default function TypewriterText({ onComplete }: TypewriterTextProps) {
  const fullText = `Hi my lovey,

I’ve been feeling this bigat sa loob since this morning, and honestly, hindi talaga ako mapakali. Kahit nasa school ako, kahit nung nag-aayos ako kanina bago pumasok, ikaw lang ang nasa isip ko. Space out ako sa lahat ng ginagawa ko kasi ang bigat-bigat ng loob ko. I’ve been feeling so heavy because I realized how much I messed up, and the thought of you being hurt because of me is something I can't shake off.

I know I kept insisting na matulog ka na dahil pagod ka at wala kang nap. In my head, I thought I was being 'responsible' by looking out for your health. But I was so focused on being 'right' about your sleep that I forgot how to be 'kind' to your heart. I failed to see what you actually needed at that moment.

I forgot that being your 'pahinga' is a privilege—it isn’t just about making sure you get enough hours of sleep. It’s about being the person you can lean on when the world gets exhausting, kapag drained ka na, at kapag kailangan mo lang maramdaman na hindi ka nag-iisa. I should have realized that sometimes, a few minutes of talking to the person you love is more healing than ten hours of sleep.

I’m so deeply sorry if I made you feel rejected, or na parang pinagtatabuyan kita. It breaks my heart thinking na baka natulog ka kagabi na mabigat ang loob, feeling unheard and lonely, all because I chose logic over love. I should have been more sensitive. Sana pala nakinig ako. I should have given you those 30 minutes or even an hour just to hear your voice, to let you vent out your day, and to just be there for you. Mas mahalaga dapat yung emotional peace mo sa piling ko kaysa sa anumang schedule ng tulog.

Masyado akong naging logical, nakalimutan kong puso mo pala yung lumalapit sa akin kagabi para humingi ng comfort. I'm genuinely sorry kung naging matigas ako at hindi kita pinagbigyan. I promise to handle things better next time—to listen to what your heart is asking for, hindi lang yung tingin kong 'tama' para sa'yo. From now on, I will prioritize being your safe space over being your 'reminder.'

I love you so much, more than I can put into words, and I’m so sorry for hurting you. I promise to be better, and I’ll be here for you always. Bati na tayo, please? Ikaw lang talaga ang pahinga ko, my lovey.`

  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const hasCalledComplete = useRef(false)

  useEffect(() => {
    let currentIndex = 0
    let timeout: NodeJS.Timeout

    const typeNextCharacter = () => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex))
        currentIndex++

        if (currentIndex === fullText.length + 1) {
          setIsComplete(true)
          if (!hasCalledComplete.current) {
            hasCalledComplete.current = true
            onComplete()
          }
        } else {
          timeout = setTimeout(typeNextCharacter, 50)
        }
      }
    }

    timeout = setTimeout(typeNextCharacter, 200)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="min-h-96 w-full">
      <div className="font-serif text-gray-800 leading-relaxed whitespace-pre-wrap text-base md:text-lg">
        {displayedText}
        {!isComplete && (
          <span className="inline-block w-2 h-6 ml-1 bg-primary animate-pulse" />
        )}
      </div>
    </div>
  )
}
