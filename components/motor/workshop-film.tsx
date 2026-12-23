"use client"

import { useEffect, useRef, useState } from "react"

export function WorkshopFilm() {
  const ref = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const update = () => {
      if (motion.matches || connection?.saveData) video.pause()
      else video.play().catch(() => {})
    }
    update()
    motion.addEventListener("change", update)
    return () => motion.removeEventListener("change", update)
  }, [])

  if (failed) return null
  return (
    <video ref={ref} className="workshop-film" muted playsInline loop preload="none"
      aria-hidden="true" disablePictureInPicture onError={() => setFailed(true)}>
      <source media="(max-width: 700px)" src="/video/mobil.mp4" type="video/mp4"/>
      <source src="/video/servis.mp4" type="video/mp4"/>
    </video>
  )
}
