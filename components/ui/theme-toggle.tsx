"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const next = React.useMemo(() => {
    if (!theme || theme === "system") return "dark"
    return theme === "dark" ? "light" : "dark"
  }, [theme])

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(next)}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border p-1 text-sm transition-colors hover:bg-muted"
    >
      {/* Avoid rendering different SVGs between server and client */}
      {!mounted ? (
        <span className="h-5 w-5 block" />
      ) : theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}
