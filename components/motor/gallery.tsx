"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react"
import { useRef, useState } from "react"
import styles from "./gallery.module.css"

const groups = ["Tümü", "Servis", "Atölye", "Ürünler"]
const photos = [
  { src: "/yeni/kare-3.jpeg", group: 1, alt: "Ustamız ön tekerlek üzerinde çalışırken" },
  { src: "/yeni/kare-8.jpeg", group: 2, alt: "Servis alanı ve motosiklet liftleri" },
  { src: "/yeni/kare-5.jpeg", group: 1, alt: "Liftte bakıma alınan kırmızı motosiklet" },
  { src: "/yeni/kare-22.jpeg", group: 3, alt: "Farklı ölçülerde motosiklet lastikleri" },
  { src: "/yeni/kare-0.jpeg", group: 1, alt: "Sökülen motor ve arka tekerlek grubu" },
  { src: "/yeni/kare-16.jpeg", group: 2, alt: "Atölyedeki lastik servis ekipmanları" },
  { src: "/yeni/kare-15.jpeg", group: 1, alt: "Bakım için hazırlanan tur motosikleti" },
  { src: "/yeni/kare-20.jpeg", group: 3, alt: "Castrol motosiklet yağları" },
  { src: "/yeni/kare-4.jpeg", group: 1, alt: "Servis liftindeki beyaz scooter" },
  { src: "/yeni/kare-18.jpeg", group: 2, alt: "Atölyedeki kabinli elektrikli araç" },
  { src: "/yeni/kare-2.jpeg", group: 1, alt: "Tezgahta motor ve aktarma sistemi" },
  { src: "/yeni/kare-23.jpeg", group: 3, alt: "Motosiklet bakım malzemeleri ve aksesuarlar" },
  { src: "/yeni/kare-7.jpeg", group: 1, alt: "Liftte ön takım kontrolü" },
  { src: "/yeni/kare-21.jpeg", group: 3, alt: "Shell yağ ve bakım ürünleri" },
  { src: "/yeni/kare-14.jpeg", group: 1, alt: "Klasik motosiklet servis alanında" },
  { src: "/yeni/kare-19.jpeg", group: 3, alt: "Motor yağları ve bakım spreyleri" },
  { src: "/yeni/kare-10.jpeg", group: 1, alt: "Atölyedeki siyah enduro motosiklet" },
  { src: "/yeni/kare-6.jpeg", group: 1, alt: "Ön far ve süspansiyon detayları" },
]

export function Gallery() {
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
        {groups.map((text, i) => <button type="button" key={text} aria-pressed={group === i}
          onClick={() => {setGroup(i); setExpanded(false)}}>{text}</button>)}
      </div>
    </div>
    <div className={styles.grid}>
      {(expanded ? items : items.slice(0, 6)).map((p, i) =>
        <button key={p.src} type="button" aria-haspopup="dialog" onClick={() => {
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
        <figcaption aria-live="polite">{(index ?? 0)+1} / {items.length} · {current.alt}</figcaption>
      </figure>}
      <button aria-label="Sonraki fotoğraf" onClick={()=>move(1)}><ArrowRight/></button>
    </dialog>
  </section>
}
