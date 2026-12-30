import { Children, useLayoutEffect, useRef, useState } from 'react'

// Sul telefono le schede scorrono di lato, con la successiva che spunta dal bordo; da tablet in su
// resta la griglia passata in className. Aspetto e misure sono in .swipe (index.css).
export default function Swipe({ as: Tag = 'div', label, className = '', children }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const [scrolls, setScrolls] = useState(false)

  useLayoutEffect(() => {
    const track = trackRef.current

    function update() {
      const cards = [...track.children]
      const max = track.scrollWidth - track.clientWidth
      setScrolls(max > 1)
      // In fondo vale l'ultima scheda, anche se non arriva ad allinearsi a sinistra.
      if (max > 1 && track.scrollLeft >= max - 2) {
        setActive(cards.length - 1)
        return
      }
      const distance = (card) => Math.abs(card.offsetLeft - cards[0].offsetLeft - track.scrollLeft)
      setActive(cards.reduce((best, card, index) => (distance(card) < distance(cards[best]) ? index : best), 0))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(track)
    track.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      track.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <div>
      <Tag
        ref={trackRef}
        className={`swipe ${className}`}
        role={Tag === 'div' ? 'group' : undefined}
        aria-label={label}
        tabIndex={scrolls ? 0 : undefined}
      >
        {children}
      </Tag>
      {scrolls ? (
        <div className="swipe-dots" aria-hidden="true">
          {Children.map(children, (_, index) => (
            <span data-active={index === active ? '' : undefined} />
          ))}
        </div>
      ) : null}
    </div>
  )
}
