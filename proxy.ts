import { NextRequest, NextResponse } from "next/server"
import { isAuthenticated } from "@/lib/auth"

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/admin/login" && !(await isAuthenticated())) {
    return NextResponse.redirect(new URL("/admin/login", request.url))
  }
  return NextResponse.next()
}
export const config = { matcher: ["/admin/:path*"] }
