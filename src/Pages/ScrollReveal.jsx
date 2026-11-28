
import { useEffect, useRef, useState } from 'react'

/*
  ScrollReveal

  This component detects when its children enter or leave the screen.

  Props:
  - children: content we want to animate
  - direction: animation direction (up, down, left, right, fade, zoom)
  - delay: animation delay in milliseconds
  - duration: animation speed in milliseconds
  - repeat: whether animation repeats when scrolling
  - distance: how far the content moves before becoming visible
*/

export const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 700,
  repeat = false,
  distance = 40,
}) => {

  // Reference to the element we want to observe
  const elementRef = useRef(null)

  // Tracks whether the element is currently visible
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {

    // Get the actual HTML element
    const element = elementRef.current

    // If no element exists, stop
    if (!element) return

    // Create an observer to detect visibility
    const observer = new IntersectionObserver(
      ([entry]) => {

        // If the element enters the visible screen
        if (entry.isIntersecting) {
          setIsVisible(true)

          // If repeat is false, stop observing after the first reveal
          if (!repeat) {
            observer.unobserve(element)
          }
        }

        // If the element leaves the screen
        else if (repeat) {
          setIsVisible(false)
        }
      },
      {
        threshold: 0.20,
      }
    )

    // Start watching the element
    observer.observe(element)

    // Cleanup when component is removed
    return () => {
      observer.disconnect()
    }

  }, [repeat])

  // Animation settings
  const revealStyle = {
    '--reveal-distance': `${distance}px`,
    '--reveal-duration': `${duration}ms`,
    '--reveal-delay': `${delay}ms`,
  }

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal ${direction} ${
        isVisible ? 'revealed' : ''
      }`}
      style={revealStyle}
    >
      {children}
    </div>
  )
}
