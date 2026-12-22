import { getPhotos } from "@/lib/gallery"
import { originals } from "@/lib/photos"
import { Gallery } from "@/components/motor/gallery"
import "./motor.css"
import { Navbar } from "@/components/navbar"
import { MotorHero } from "@/components/motor/motor-hero"
import { MotorServices } from "@/components/motor/motor-services"
import { MotorShop } from "@/components/motor/motor-shop"
import { MotorSales } from "@/components/motor/motor-sales"
import { MotorContact } from "@/components/motor/motor-contact"
import { MotorPartners } from "@/components/motor/motor-partners"
import { Footer } from "@/components/footer"
import { prisma } from "@/lib/prisma"

export const dynamic = 'force-dynamic'

export default async function MotorPage() {
  const gallery = getPhotos().then(rows=>rows.filter(p=>!p.hidden)).catch(()=>originals)
  const [categories, listings] = await Promise.all([
    prisma.category.findMany({
      include: {
        products: { orderBy: { createdAt: "asc" } },
        subCategories: { orderBy: { createdAt: "asc" } },
      },
      orderBy: { createdAt: "asc" },
    }),
    prisma.motorListing.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]).catch(() => {
    console.error("Katalog verilerine ulaşılamadı")
    return [[], []] as [never[], never[]]
  })
  const photos = await gallery
  const available = categories.filter(c => c.products.length > 0)

  return (
    <main className="rk">
      <Navbar hasGallery={photos.length > 0} hasProducts={available.length > 0} hasListings={listings.length > 0} />
      <MotorHero />
      <MotorServices />
      {photos.length > 0 && <Gallery photos={photos} />}
      {available.length > 0 && <MotorShop categories={available} />}
      <MotorSales listings={listings} />
      <MotorContact />
      <MotorPartners />
      <Footer />
    </main>
  )
}
