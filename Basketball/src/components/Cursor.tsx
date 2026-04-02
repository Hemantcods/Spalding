import { div } from 'motion/react-client'
import React, { useEffect, useState } from 'react'

const Cursor = () => {
  const [hover, setHover] = useState(false)
  const [move, setmove] = useState(false)
  useEffect(() => {
    const cursor = document.querySelector('.ptr') as HTMLDivElement;

    const moveCursor = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.transform = `translate3d(${e.pageX}px, ${e.pageY}px, 0)`;
      }
    };

    const handleMouseEnter = () => setHover(true)
    const handleMouseLeave = () => setHover(false)

    // Add hover listeners to all interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, [role="button"], .hover-trigger')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    window.addEventListener('mousemove', moveCursor);

    return () => {
      setmove(false)
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    };
  },[move])

  const cursorSize = hover ? 'w-15 h-15' : 'w-6 h-6'

  return (
    <div className='w-full h-full'>
      <div className={`ptr z-100 bg-white absolute rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-200 ease-out ${cursorSize}`} onMouseMove={()=>setmove(true)}>

    </div>
    </div>

  )
}

export default Cursor