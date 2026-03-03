import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { email, password } = await req.json()

  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    return NextResponse.json(
      { success: false, message: "Server misconfigured" },
      { status: 500 }
    )
  }

  if (email === adminEmail && password === adminPassword) {
    return NextResponse.json({ success: true })
  }

  return NextResponse.json(
    { success: false, message: "Invalid email or password" },
    { status: 401 }
    
  )
  
}
