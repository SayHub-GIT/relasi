export function setAdminSession(): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("admin_session", "true")
    localStorage.setItem("admin_session_time", new Date().toISOString())
  }
}

export function clearAdminSession(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("admin_session")
    localStorage.removeItem("admin_session_time")
  }
}

export function isAdminLoggedIn(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem("admin_session") === "true"
}

export function isSessionValid(): boolean {
  if (typeof window === "undefined") return false
  const sessionTime = localStorage.getItem("admin_session_time")
  if (!sessionTime) return false

  const sessionDate = new Date(sessionTime)
  const now = new Date()
  const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000

  return now.getTime() - sessionDate.getTime() < sevenDaysInMs
}