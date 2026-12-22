import { jwtVerify, SignJWT } from "jose"
import { cookies } from "next/headers"

const secret = process.env.JWT_SECRET
const key = secret ? new TextEncoder().encode(secret) : null

export async function signAdminToken() {
  if (!key) throw new Error("JWT_SECRET eksik")
  return new SignJWT({ role: "admin" }).setProtectedHeader({ alg: "HS256" })
    .setIssuedAt().setExpirationTime("8h").sign(key)
}

export async function isAuthenticated() {
  const token = (await cookies()).get("admin-token")?.value
  if (!key || !token) return false
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] })
    return payload.role === "admin" && typeof payload.exp === "number"
  } catch { return false }
}
