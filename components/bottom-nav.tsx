"use client"

import Link from "next/link"
import { Home, MapPin, Bell, BarChart3, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

interface BottomNavProps {
  active: "home" | "fields" | "notifications" | "insights" | "settings"
}

export function BottomNav({ active }: BottomNavProps) {
  const navItems = [
    { id: "home", label: "Home", icon: Home, href: "/dashboard" },
    { id: "fields", label: "Fields", icon: MapPin, href: "/fields" },
    { id: "notifications", label: "Alerts", icon: Bell, href: "/notifications" },
    { id: "insights", label: "Insights", icon: BarChart3, href: "/insights" },
    { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
