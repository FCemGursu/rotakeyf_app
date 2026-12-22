"use client"
import { useState } from "react"
import { ArrowUpRight, Wrench, Disc3, Scale, CalendarDays, Activity, Settings, Zap, Cog, MessageCircle } from "lucide-react"
import { services, whatsapp, phone, displayPhone } from "./service"

const icons = [Wrench, Disc3, Scale, CalendarDays, Activity, Settings, Zap, Cog]
export function MotorServices() {
  const [service, setService] = useState(services[0][0])
  const [bike, setBike] = useState("")
  const [note, setNote] = useState("")
  const urgent = service === "Yol yardım"
  const message = ["Merhaba RotaKeyf,", service + " için " + (urgent ? "yardım istiyorum." : "uygunluğunuzu öğrenebilir miyim?"), bike.trim() && "Motorum: " + bike.trim(), note.trim()].filter(Boolean).join("\n")
  return <>
    <section className="wrap services" id="hizmetlerimiz">
      <div className="eyebrow">Servisimiz</div>
      <h2>Hizmetlerimiz</h2>
      <div className="tiles">{services.map(([name, description], i)=>{
        const Icon = icons[i]
        return <a href="#servis" key={name} onClick={()=>setService(name)}>
          <Icon size={34} strokeWidth={1.65}/><ArrowUpRight/>
          <h3>{name}</h3><p>{description}</p>
        </a>
      })}</div>
    </section>
    <section className="request" id="servis">
      <div className="wrap split">
        <div>
          <div className="eyebrow">WhatsApp ile iletişim</div>
          <h2>Servis talebi</h2>
          <p>Hizmeti seçin ve hazırlanan mesajı WhatsApp’ta gönderin. Randevunuz servisimizle gün ve saat konusunda anlaştığınızda kesinleşir.</p>
          <a className="direct" href={"tel:"+phone}>Yolda mı kaldınız? {displayPhone}</a>
        </div>
        <form onSubmit={e=>{ e.preventDefault(); window.location.assign(whatsapp(message)) }}>
          <label>Hizmet<select value={service} onChange={e=>setService(e.target.value)}>{services.map(([name])=><option key={name}>{name}</option>)}<option>Aksesuar ve ekipman</option><option>Yol yardım</option></select></label>
          <label>Motosiklet <input maxLength={85} placeholder="Marka ve model" value={bike} onChange={e=>setBike(e.target.value)}/></label>
          <label className="wide">{urgent ? "Bulunduğunuz yer" : "Tercih ettiğiniz gün veya notunuz"}
            <textarea maxLength={450} rows={2} value={note} onChange={e=>setNote(e.target.value)} placeholder={urgent ? "Konumunuzu tarif edin" : "Örn. Salı öğleden sonra uygun olur mu?"}/>
          </label>
          <button className="action wide"><MessageCircle/>WhatsApp’ta devam et</button>
        </form>
      </div>
    </section>
  </>
}
