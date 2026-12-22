export const phone = "+905373014847"
export const displayPhone = "0537 301 48 47"
export const address = "Ertuğrulgazi Mahallesi, Görsem Sokak 6/A, Tepebaşı, Eskişehir"
export const directions = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address)
export const whatsapp = (text: string) => "https://wa.me/" + phone.slice(1) + "?text=" + encodeURIComponent(text)

export const services = [
  ["Periyodik bakım", "Yağ ve filtre değişimi, zincir ayarı ve genel kontrol."],
  ["Lastik servisi", "Motosiklet lastiği değişimi ve patlak tamiri."],
  ["Aksesuar ve ekipman", "Kask, eldiven, mont ve motosikletinize uygun aksesuarlar."],
  ["Yol yardım", "Yolda kalan motosikletiniz için servisimize transfer."],
]

