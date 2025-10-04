"use client"

import { SatelliteMap } from "@/components/satellite-map"
import { QuickStats } from "@/components/quick-stats"
import { AlertsOverview } from "@/components/alerts-overview"
import { BottomNav } from "@/components/bottom-nav"
import { AuthGuard } from "@/components/auth-guard"
import { AuthHeader } from "@/components/auth-header"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Reveal } from "@/components/ui/reveal"

function DashboardContent() {
  const router = useRouter()
  const [userName, setUserName] = useState("")

  useEffect(() => {
    const name = localStorage.getItem("userName") || "Farmer"
    setUserName(name)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userName")
    router.push("/login")
  }

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Header */}
      <AuthHeader title={`Welcome, ${userName}`} subtitle="Monitor your fields in real-time" />

      {/* Content - wider layout for desktop */}
      <Reveal className="delay-100">
        <div className="mx-auto max-w-5xl space-y-6 p-6">
          <QuickStats />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg overflow-hidden border border-border/50">
                <div className="h-[480px] w-full">
                  <SatelliteMap />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <AlertsOverview />
              {/* future right-column cards could go here */}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bottom Navigation */}
      <BottomNav active="home" />
    </main>
  )
}

export default function FarmerDashboard() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  )
}
