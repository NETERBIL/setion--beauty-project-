import { useEffect, useRef } from 'react'
export default function Cursor() {
  const dot  = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    const move = e => {
      if (dot.current)  { dot.current.style.left  = e.clientX - 5 + 'px'; dot.current.style.top  = e.clientY - 5 + 'px' }
      setTimeout(() => {
        if (ring.current) { ring.current.style.left = e.clientX - 18 + 'px'; ring.current.style.top = e.clientY - 18 + 'px' }
      }, 70)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return (
    <>
      <div ref={dot}  className="cursor" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
