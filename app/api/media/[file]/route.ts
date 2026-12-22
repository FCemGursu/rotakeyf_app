import { readFile } from "node:fs/promises"
import path from "node:path"

export async function GET(_:Request,{params}:{params:Promise<{file:string}>}) {
  const {file}=await params
  if (process.env.LOCAL_DEMO !== "1" || process.env.VERCEL || !/^[a-f0-9-]{36}\.webp$/.test(file))
    return new Response(null,{status:404})
  try {
    const bytes=await readFile(path.join(process.cwd(),".uploads",file))
    return new Response(new Uint8Array(bytes),{headers:{"Content-Type":"image/webp","X-Content-Type-Options":"nosniff"}})
  } catch {return new Response(null,{status:404})}
}
