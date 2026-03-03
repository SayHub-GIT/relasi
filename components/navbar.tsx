"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, LogOut, BarChart3 } from "lucide-react"
import { clearAdminSession } from "@/lib/admin-auth"
import { useTheme } from "next-themes"

interface NavbarProps {
  onLoginClick: () => void
  onLogoutClick: () => void
  onAdminClick: () => void
  onSalesLogClick: () => void
  isAdmin: boolean
}

export default function Navbar({
  onLoginClick,
  onLogoutClick,
  onAdminClick,
  onSalesLogClick,
  isAdmin,
}: NavbarProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleLogout = () => {
    clearAdminSession()
    onLogoutClick()
  }

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={theme === "dark" ? "/R-Dark.png" : "/R-Light.png"}
            alt="Relasi Store Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-xl font-bold text-foreground">Relasi Store</h1>
        </div>

        <div className="flex items-center gap-4">
          {isAdmin && (
            <>
              <Button onClick={onSalesLogClick}>
                <BarChart3 className="w-4 h-4 mr-2" />
                Sales Log
              </Button>
              <Button onClick={onAdminClick}>
                + Add Laptop
              </Button>
            </>
          )}

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {isAdmin ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={handleLogout}
              className="text-destructive hover:bg-destructive/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          ) : (
            <Button onClick={onLoginClick}>
              Login
            </Button>
          )}
        </div>
      </div>
    </nav>
  )
}