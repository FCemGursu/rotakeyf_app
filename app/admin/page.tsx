import { redirect } from "next/navigation"
import { isAuthenticated } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { getPhotos } from "@/lib/gallery"
import Dashboard from "./dashboard"

export const metadata = {title:"Yönetim",robots:{index:false,follow:false}}
export default async function AdminPage(){
  if(!await isAuthenticated()) redirect("/admin/login")
  const [categories, listings, photos] = await Promise.all([
    prisma.category.findMany({include:{subCategories:true,products:true},orderBy:{id:"asc"}}),
    prisma.motorListing.findMany({orderBy:{id:"desc"}}),getPhotos()
  ])
  return <Dashboard categories={categories} listings={listings} photos={photos} demo={process.env.LOCAL_DEMO==="1"}/>
}
