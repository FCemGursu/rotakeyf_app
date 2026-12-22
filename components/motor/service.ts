export const phone = "+905373014847"
export const displayPhone = "0537 301 48 47"
export const district = "Odunpazarı"
export const address = "Emek Mahallesi, Uslucan Sokak No: 16, " + district + ", Eskişehir"
export const directions = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address)
export const whatsapp = (text: string) => "https://wa.me/" + phone.slice(1) + "?text=" + encodeURIComponent(text)

export const services = [
  ["Motosiklet Tamir & Bakım","Motosikletinizin genel kontrolü, bakımı ve arızalı parçaların onarımı."],
  ["Lastik Sökme Takma","Ön ve arka lastiklerin sökülmesi ve yeni lastiklerin montajı."],
  ["Balans","Sürüş sırasında titreşimi azaltmak için tekerlek balans ayarı."],
  ["Periyodik Bakım","Kilometreye göre yağ ve filtre değişimi, zincir ayarı ve genel kontrol."],
  ["Arıza Tespit","Ses, titreşim veya performans kaybının kaynağını belirlemeye yönelik kontroller."],
  ["Mekanik İşler","Fren, debriyaj ve aktarma sistemlerinin kontrolü ve onarımı."],
  ["Elektrik","Akü, şarj sistemi, aydınlatma ve elektrik tesisatı kontrolleri."],
  ["Yedek Parça","Motosikletinizin marka ve modeline uygun parçalar için stok ve fiyat bilgisi."],
]
