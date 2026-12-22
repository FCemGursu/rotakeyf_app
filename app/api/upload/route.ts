import { v2 as cloudinary } from "cloudinary"
import { isAuthenticated } from "@/lib/auth"
import sharp from "sharp"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

export async function POST(request: Request) {
  if (!await isAuthenticated()) return Response.json({error:"Giriş gerekli"},{status:401})
  const invalid=()=>Response.json({error:"En fazla 4 MB boyutunda JPEG, PNG veya WebP seçin."},{status:400})
  if (Number(request.headers.get("content-length"))>4300000) return invalid()
  const file=(await request.formData().catch(()=>null))?.get("file")
  if (!(file instanceof File) || file.size>4194304) return invalid()
  const image=sharp(Buffer.from(await file.arrayBuffer()),{limitInputPixels:30000000})
  const metadata=await image.metadata().catch(()=>null)
  if (!metadata || !["jpeg","png","webp"].includes(metadata.format)) return invalid()
  const bytes=await image.rotate().resize({width:1920,height:1920,fit:"inside",withoutEnlargement:true})
    .webp({quality:85}).toBuffer().catch(()=>null)
  if(!bytes) return invalid()
  if(process.env.LOCAL_DEMO==="1" && !process.env.VERCEL){
    const dir=path.join(process.cwd(),".uploads")
    await mkdir(dir,{recursive:true})
    const fileName=crypto.randomUUID()+".webp"
    await writeFile(path.join(dir,fileName),bytes)
    return Response.json({url:"/api/media/"+fileName})
  }
  cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET})
  try {
    const result=await cloudinary.uploader.upload("data:image/webp;base64,"+bytes.toString("base64"),{folder:"rotakeyf"})
    return Response.json({url:result.secure_url})
  } catch {return Response.json({error:"Cloudinary yüklemesi başarısız."},{status:502})}
}
