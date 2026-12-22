"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react"
import { useRef, useState } from "react"
import styles from "./gallery.module.css"

import {groups} from "@/lib/photos"

export function Gallery({photos}:{photos:{src:string;alt:string;group:number}[]}) {
  const [group, setGroup] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<number | null>(null)
  const items = photos.filter(p => !group || p.group === group)
  const current = index === null ? null : items[index]
  const move = (step: number) => setIndex(i => ((i ?? 0) + step + items.length) % items.length)

  return <section className={"wrap " + styles.gallery} id="galeri" aria-label="Fotoğraf galerisi">
    <div className="eyebrow">Fotoğraf galerisi</div>
    <div className={styles.heading}>
      <h2>Servisten kareler</h2>
      <div className={styles.filters}>
        {groups.map((text, i) => (!i || photos.some(p=>p.group===i)) && <button type="button" key={text} aria-pressed={group === i}
          onClick={() => {setGroup(i); setExpanded(false)}}>{text}</button>)}
      </div>
    </div>
    <div className={styles.grid}>
      {(expanded ? items : items.slice(0, 6)).map((p, i) =>
        <button data-featured={p.src === "/yeni/usta.jpeg"} key={p.src} type="button" aria-haspopup="dialog" onClick={() => {
          setIndex(i)
          dialog.current?.showModal()
        }}>
          <Image src={p.src} alt={p.alt} fill sizes="(max-width: 680px) 45vw, (max-width: 950px) 30vw, 22vw"/>
          <span><Expand size={17}/></span>
        </button>)}
    </div>
    {items.length > 6 && <button className={styles.more} type="button" aria-expanded={expanded} onClick={()=>{
      if (expanded) document.getElementById("galeri")?.scrollIntoView()
      setExpanded(!expanded)
    }}>{expanded ? "Daha az göster" : "Tüm fotoğrafları göster (" + items.length + ")"}</button>}
    <dialog ref={dialog} aria-label="Büyük fotoğraf" className={styles.viewer}
      onClose={()=>setIndex(null)}
      onClick={e=>{if (e.target === e.currentTarget) dialog.current?.close()}}
      onKeyDown={e=>{
        if (e.key === "ArrowLeft") move(-1)
        if (e.key === "ArrowRight") move(1)
      }}>
      <button aria-label="Kapat" onClick={()=>dialog.current?.close()}><X/></button>
      <button aria-label="Önceki fotoğraf" onClick={()=>move(-1)}><ArrowLeft/></button>
      {current && <figure onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{
        if(start.current !== null){
          const dx=e.changedTouches[0].clientX-start.current
          if(Math.abs(dx)>50) move(dx<0?1:-1)
          start.current=null
        }
      }}>
        <div><Image key={current.src} src={current.src} fill sizes="(max-width: 680px) 96vw, 65vh" loading="eager" alt={current.alt}/></div>
        <figcaption className="sr-only" aria-live="polite">{(index ?? 0)+1} / {items.length} · {current.alt}</figcaption>
      </figure>}
      <button aria-label="Sonraki fotoğraf" onClick={()=>move(1)}><ArrowRight/></button>
    </dialog>
  </section>
}
