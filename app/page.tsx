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
  ])

  return (
    <main className="min-h-screen bg-background">
      <Navbar hasListings={listings.length > 0} />
      <MotorHero />
      <MotorServices />
      <MotorShop categories={categories} />
      <MotorSales listings={listings} />
      <MotorContact />
      <MotorPartners />
      <Footer />
    </main>
  )
}
