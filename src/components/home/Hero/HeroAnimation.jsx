import { useEffect, useRef, useState } from 'react'
import './HeroAnimation.css'

const TOTAL_FRAMES = 452          // number of files in public/frames
const STEP = 1                    // 2 = use every 2nd frame (half the download, slightly less smooth)
const FRAME_COUNT = Math.floor(TOTAL_FRAMES / STEP)
const BATCH = 12                  // frames requested at a time, so the page is not flooded

const src = (i) => `/frames/frame_${String(i * STEP + 1).padStart(4, '0')}.jpg`

// Each chapter owns a slice of the scroll (start / end are 0..1 of the hero).
const chapters = [
  { start: 0.0, end: 0.2, title: 'It starts in our warehouse', text: 'Every order is picked, checked and sealed.' },
  { start: 0.2, end: 0.42, title: 'Then it hits the road', text: 'Our vans carry your supplements to your city.' },
  { start: 0.42, end: 0.64, title: 'Packed with care', text: 'Each bottle is scanned and boxed, one order at a time.' },
  { start: 0.64, end: 0.86, title: 'Straight to your door', text: 'No middle stops, from our van to your doorstep.' },
  { start: 0.86, end: 1.01, title: 'Very naturally known', text: 'Open the box and meet the range.' },
]

export default function HeroAnimation({ progress = 0 }) {
  const canvasRef = useRef(null)
  const images = useRef([])
  const target = useRef(0)
  const current = useRef(0)
  const [loaded, setLoaded] = useState(0)

  // Load the frames in small batches, first frames first.
  useEffect(() => {
    let cancelled = false
    let next = 0
    let done = 0
    images.current = new Array(FRAME_COUNT)

    const loadBatch = () => {
      if (cancelled || next >= FRAME_COUNT) return
      const end = Math.min(next + BATCH, FRAME_COUNT)
      let pending = end - next
      for (; next < end; next++) {
        const i = next
        const img = new Image()
        const finish = () => {
          done++
          if (done % 10 === 0 || done === FRAME_COUNT) setLoaded(done)
          if (--pending === 0) setTimeout(loadBatch, 0)
        }
        img.onload = finish
        img.onerror = finish
        img.src = src(i)
        images.current[i] = img
      }
    }
    loadBatch()
    return () => { cancelled = true }
  }, [])

  // The frame we want follows the scroll.
  useEffect(() => {
    target.current = progress * (FRAME_COUNT - 1)
  }, [progress])

  // Draw loop: glides toward the wanted frame instead of jumping.
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let last = -1

    const draw = (img) => {
      const { width: cw, height: ch } = canvas
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)   // "cover"
      const w = img.naturalWidth * s
      const h = img.naturalHeight * s
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, canvas.clientWidth * dpr)
      canvas.height = Math.max(1, canvas.clientHeight * dpr)
      last = -1
    }
    const ready = (img) => img && img.complete && img.naturalWidth

    const tick = () => {
      current.current += (target.current - current.current) * 0.12
      let idx = Math.round(current.current)
      while (idx > 0 && !ready(images.current[idx])) idx--          // nearest frame that has loaded
      const img = images.current[idx]
      if (idx !== last && ready(img)) { draw(img); last = idx }
      raf = requestAnimationFrame(tick)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  return (
    <div className="hanim" role="img" aria-label="From our warehouse to your door">
      <canvas ref={canvasRef} className="hanim__canvas" />
      <div className="hanim__shade" />

      {chapters.map((c) => {
        const t = (progress - c.start) / (c.end - c.start)          // 0..1 inside the chapter
        const visible = t >= 0 && t <= 1
        const fade = Math.min(1, Math.max(0, Math.min(t, 1 - t) * 5))
        return (
          <div
            key={c.title}
            className="hanim__chapter"
            style={{ opacity: visible ? fade : 0, transform: `translateY(${(0.5 - t) * 24}px)` }}
          >
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        )
      })}

      <div className="hanim__bar"><span style={{ transform: `scaleX(${progress})` }} /></div>
      {progress < 0.03 && <div className="hanim__hint"></div>}
      {loaded < FRAME_COUNT && <div className="hanim__loading">Loading {Math.round((loaded / FRAME_COUNT) * 100)}%</div>}
    </div>
  )
}
