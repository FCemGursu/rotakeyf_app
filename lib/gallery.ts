import { prisma } from "./prisma"
import { originals } from "./photos"

export async function getPhotos() {
  const rows = await prisma.galleryPhoto.findMany({orderBy: {id:"desc"}})
  const changed = new Set(rows.map(row=>row.src))
  const photos = [...rows, ...originals.filter(p=>!changed.has(p.src)).map(p=>({...p,hidden:false}))]
  const owner = "/yeni/usta.jpeg"
  return photos.sort((a,b)=>Number(b.src===owner)-Number(a.src===owner))
}
