import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { isAuthenticated } from '@/lib/auth'

export async function GET() {
  const categories = await prisma.category.findMany({
    include: {
      products: { orderBy: { createdAt: 'asc' } },
      subCategories: { orderBy: { createdAt: 'asc' } },
    },
    orderBy: { createdAt: 'asc' },
  })

  return NextResponse.json(categories)
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 })
  }

  const { name } = await request.json()

  if (!name?.trim()) {
    return NextResponse.json({ error: 'Eksik alan' }, { status: 400 })
  }

  const category = await prisma.category.create({
    data: { name: name.trim() },
  })

  return NextResponse.json(category)
}
