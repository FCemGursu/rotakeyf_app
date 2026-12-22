import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react"
import { directions, address, phone, displayPhone } from "./service"

export function MotorContact() {
  return <section id="iletisim" className="wrap contact">
    <div className="eyebrow">Tepebaşı / Eskişehir</div>
    <h2>Bize ulaşın</h2>
    <div className="details">
      <a href={directions} target="_blank" rel="noopener noreferrer"><MapPin/><strong>Yol tarifi al <ArrowUpRight size={18}/></strong><p>{address}</p></a>
      <a href={"tel:"+phone}><Phone/><strong>Telefon</strong><p>{displayPhone}</p></a>
      <div><Clock/><strong>Çalışma saatleri</strong><p>Hafta içi 11.00 – 20.00<br/>Hafta sonu için lütfen arayın.</p></div>
    </div>
  </section>
}

