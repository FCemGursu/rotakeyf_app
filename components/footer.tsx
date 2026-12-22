import { ArrowUp } from "lucide-react"
export function Footer() {
  return <footer><div className="wrap">© {new Date().getFullYear()} RotaKeyf Motor<a href="#anasayfa">Başa dön <ArrowUp size={16}/></a></div></footer>
}

