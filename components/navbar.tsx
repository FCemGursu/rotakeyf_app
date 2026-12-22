"use client"

import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar({ hasListings }: { hasListings: boolean }) {
  const [open, setOpen] = useState(false)
  const links = [
    ["hizmetlerimiz", "Hizmetlerimiz"],
    ["urunlerimiz", "Ürünlerimiz"],
    ...(hasListings ? [["satilik-motosikletler", "Satılık Motosikletler"]] : []),
    ["iletisim", "İletişim"],
  ]
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-4">
        <a href="#" onClick={() => setOpen(false)} className="relative w-32 h-16">
          <Image src="/rotayazı.png" alt="RotaKeyf Motor" fill sizes="128px" className="object-contain" priority />
        </a>
        <button className="md:hidden p-2" aria-label="Menü" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col pb-3 md:pb-0 md:flex md:flex-row md:w-auto md:gap-6`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-3 text-sm font-medium hover:text-primary">
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
