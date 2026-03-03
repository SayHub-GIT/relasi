import { type NextRequest, NextResponse } from "next/server"
import { verifyAdminCredentials } from "@/lib/admin-auth"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Debug logging - remove after testing
    console.log("[v0] Auth attempt - Email:", email)
    console.log("[v0] Env ADMIN_EMAIL:", process.env.ADMIN_EMAIL)
    console.log("[v0] Env ADMIN_PASSWORD exists:", !!process.env.ADMIN_PASSWORD)

    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password required" }, { status: 400 })
    }

    const isValid = verifyAdminCredentials(email, password)

    if (isValid) {
      return NextResponse.json({ success: true, message: "Login successful" })
    } else {
      return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 })
    }
  } catch (error) {
    console.error("[v0] Auth verification error:", error)
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 })
  }
}
