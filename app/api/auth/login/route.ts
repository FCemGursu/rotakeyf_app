import { NextRequest, NextResponse } from 'next/server'
import { signAdminToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const { password } = await request.json().catch(()=>({})) ?? {}
  const demo = process.env.LOCAL_DEMO === "1" && !process.env.VERCEL
  if (!process.env.JWT_SECRET || !process.env.ADMIN_PASSWORD || (!demo && process.env.ADMIN_PASSWORD.length < 10)) {
    return NextResponse.json({error:"Yönetici ayarlarını kontrol edin."},{status:503})
  }

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Geçersiz şifre' }, { status: 401 })
  }

  const token = await signAdminToken()

  const response = NextResponse.json({ success: true })
  response.cookies.set('admin-token', token, {
    httpOnly: true,
    secure: !demo && process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 8,
    path: '/',
  })

  return response
}
