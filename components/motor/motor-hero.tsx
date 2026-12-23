import { WorkshopFilm } from "./workshop-film"
﻿import Image from "next/image"
import { ArrowUpRight, MapPin, CalendarDays } from "lucide-react"
import { district, directions } from "./service"

export function MotorHero() {
  return <section className="hero" id="anasayfa">
    <Image src="/yeni/kapakresmi.jpeg" alt="" fill preload sizes="(max-width:700px) 100vw, 56vw" />
    <WorkshopFilm />
    <div className="wrap">
      <div className="eyebrow">Eskişehir · {district}</div>
      <h1>Motosiklet<br/><em>Bakım & Servis</em></h1>
      <p>Periyodik bakımdan lastik değişimine, motosikletiniz için ihtiyacınız olan hizmetler tek adreste.</p>
      <div className="actions">
        <a className="action" href="#servis"><CalendarDays/>Randevu talep et</a>
        <a className="action outline" href={directions} target="_blank" rel="noopener noreferrer"><MapPin/>Yol tarifi al<ArrowUpRight/></a>
      </div>
    </div>
  </section>
}
