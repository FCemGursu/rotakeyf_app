import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { isAuthenticated } from '@/lib/auth'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 })
  }

  const { id } = await params
  const { name, description, price, imageUrl, inStock, categoryId, subCategoryId } =
    await request.json()

  const old = await prisma.product.findUnique({where:{id:Number(id)}})
  if(!old) return NextResponse.json({error:"Ürün bulunamadı."},{status:404})
  const sub = subCategoryId === undefined ? old.subCategoryId : subCategoryId
  if(sub && !await prisma.subCategory.findFirst({where:{id:Number(sub),categoryId:Number(categoryId ?? old.categoryId)}})) return NextResponse.json({error:"Alt kategori geçersiz."},{status:400})
  const product = await prisma.product.update({
    where: { id: parseInt(id) },
    data: {
      ...(name !== undefined && { name: name.trim() }),
      ...(description !== undefined && { description: description?.trim() || null }),
      ...(price !== undefined && { price: price?.trim() || null }),
      ...(imageUrl !== undefined && { imageUrl: imageUrl || null }),
      ...(inStock !== undefined && { inStock }),
      ...(categoryId !== undefined && { categoryId: parseInt(categoryId) }),
      ...(subCategoryId !== undefined && { subCategoryId: subCategoryId ? parseInt(subCategoryId) : null }),
    },
    include: { category: true },
  })

  return NextResponse.json(product)
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 })
  }

  const { id } = await params

  await prisma.product.delete({
    where: { id: parseInt(id) },
  })

  return NextResponse.json({ success: true })
}
