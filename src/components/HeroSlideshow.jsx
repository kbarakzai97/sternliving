import { useEffect, useRef, useState } from 'react'

const SLIDE_MS = 5000
// Wait until the page has settled before downloading the next photo.
const PRELOAD_DELAY_MS = 1500

function HeroSlideshow({ slides, firstImagePriority }) {
  const [current, setCurrent] = useState(0)
  // Only photos that have been shown or are up next are on the page, so the rest aren't downloaded.
  const [loadedCount, setLoadedCount] = useState(1)
  const images = useRef([])
  const next = (current + 1) % slides.length

  useEffect(() => {
    // Visitors who ask their device for less motion just see the first photo.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const preload = setTimeout(() => setLoadedCount((count) => Math.max(count, next + 1)), PRELOAD_DELAY_MS)
    const advance = setInterval(() => {
      // On a slow connection, stay on this photo until the next one has arrived.
      const image = images.current[next]
      if (!document.hidden && image?.complete && image.naturalWidth) setCurrent(next)
    }, SLIDE_MS)
    return () => {
      clearTimeout(preload)
      clearInterval(advance)
    }
  }, [next])

  return (
    <div className="hero__media">
      {slides.slice(0, loadedCount).map(({ src, srcSet, alt }, i) => (
        <img
          key={src}
          ref={(image) => {
            images.current[i] = image
          }}
          src={src}
          srcSet={srcSet}
          sizes="100vw"
          fetchPriority={i === 0 ? firstImagePriority : 'low'}
          className={i === current ? 'hero__image hero__image--active' : 'hero__image'}
          alt={alt}
          aria-hidden={i !== current}
        />
      ))}
    </div>
  )
}

export default HeroSlideshow
