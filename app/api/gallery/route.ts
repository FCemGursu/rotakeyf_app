import { isAuthenticated } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  if (!await isAuthenticated()) return Response.json({error:"Giriş gerekli"},{status:401})
  const {src,alt,group,hidden} = await request.json().catch(()=>({})) ?? {}
  if (typeof src !== "string" || !/^(\/yeni\/(?:kare-\d+|usta)\.jpeg$|\/api\/media\/[a-f0-9-]+\.webp$|https:\/\/res\.cloudinary\.com\/)/.test(src)
    || typeof alt !== "string" || !alt.trim() || alt.length>160 || ![1,2,3].includes(group) || typeof hidden !== "boolean") {
    return Response.json({error:"Fotoğraf, başlık ve grup gerekli."},{status:400})
  }
  const data={alt:alt.trim(),group,hidden}
  return Response.json(await prisma.galleryPhoto.upsert({where:{src},create:{src,...data},update:data}))
}
