"use client"
import { Instagram } from "./instagram"
import Image from "next/image"
import { Menu, Phone, X } from "lucide-react"
import { useState } from "react"
import { phone, displayPhone } from "./motor/service"

export function Navbar({ hasListings, hasProducts, hasGallery }: { hasGallery:boolean; hasListings: boolean; hasProducts: boolean }) {
  const [open, setOpen] = useState(false)
  const links = [
    ["anasayfa", "Ana sayfa"], ["hizmetlerimiz", "Hizmetler"],
    ...(hasProducts ? [["urunlerimiz", "Ürünler"]] : []),
    ...(hasListings ? [["satilik-motosikletler", "İlanlar"]] : []),
    ["servis", "Randevu"], ...(hasGallery ? [["galeri", "Galeri"]] : []), ["iletisim", "İletişim"]
  ]
  return <header onKeyDown={e => { if (e.key === "Escape") setOpen(false) }}>
    <div className="wrap top">
      <a href="#anasayfa" onClick={()=>setOpen(false)}><Image src="/rotayazı.png" width={146} height={56} alt="Rotakeyf" preload /></a>
      <nav id="navigation" className={open ? "expanded" : ""}>
        {links.map(([id, label])=><a key={id} href={"#"+id} onClick={()=>setOpen(false)}>{label}</a>)}
      </nav>
      <Instagram compact />
      <a className="call" href={"tel:"+phone}><Phone size={17}/><span>{displayPhone}</span></a>
      <button className="toggle" aria-expanded={open} aria-controls="navigation" aria-label="Menü" onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
