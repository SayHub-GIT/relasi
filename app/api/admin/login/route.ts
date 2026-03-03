import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { email, password } = await req.json()
console.log("=== LOGIN ROUTE HIT ===")
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    return NextResponse.json(
      { success: false, message: "Server config error" },
      { status: 500 }
    )
  }

  if (email === adminEmail && password === adminPassword) {
    return NextResponse.json({ success: true })
  }

  return NextResponse.json(
    { success: false, message: "Invalid credentials" },
    { status: 401 }
  )
  
}
console.log("ENV EMAIL:", process.env.ADMIN_EMAIL)
console.log("ENV PASS:", process.env.ADMIN_PASSWORD)
