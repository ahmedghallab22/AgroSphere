"use client"

import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AuthHeader } from "@/components/auth-header"
// language feature removed — using static English strings
import { User, MapPin, CreditCard, Bell, Globe, LogOut, ChevronRight } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"

export default function SettingsPage() {
  const subscriptionPlans = [
    {
      name: "Basic",
      price: "$15",
      unit: "per feddan",
      features: ["Basic monitoring", "Weekly reports", "Email alerts"],
    },
    {
      name: "Standard",
      price: "$20",
      unit: "per feddan",
      features: ["Real-time monitoring", "Daily reports", "SMS + Email alerts", "Pest detection"],
      current: true,
    },
    {
      name: "Pro",
      price: "$40",
      unit: "per feddan",
      features: ["Advanced AI insights", "Hourly updates", "Priority support", "Custom recommendations"],
    },
  ]

  const settingsOptions = [
    { icon: Bell, label: "Notifications", description: "Manage alert preferences" },
    { icon: Globe, label: "Language", description: "English" },
    { icon: MapPin, label: "Location", description: "Update farm coordinates" },
  ]

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Header */}
  <AuthHeader title={"Settings"} subtitle={"Manage your account and preferences"} />

    {/* Content */}
  <Reveal className="delay-100">
  <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 lg:max-w-3xl space-y-4">
        {/* Profile */}
        <Card className="border-border/50">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-lg font-semibold text-foreground">Ahmed Hassan</p>
              <p className="text-sm text-muted-foreground">Farm Owner</p>
              <p className="text-xs text-muted-foreground">247 acres • 12 fields</p>
            </div>
            <Button variant="ghost" size="icon">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        {/* Subscription Plans */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg font-semibold">Subscription Plan</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-lg border p-4 ${
                  plan.current ? "border-primary bg-primary/5" : "border-border/50 bg-card"
                }`}
              >
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <p className="text-base font-semibold text-foreground">{plan.name}</p>
                    <p className="text-xs text-muted-foreground">{plan.unit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-foreground">{plan.price}</p>
                    {plan.current && (
                      <span className="inline-block rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                        Current
                      </span>
                    )}
                  </div>
                </div>
                <ul className="space-y-1">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="text-xs text-muted-foreground">
                      • {feature}
                    </li>
                  ))}
                </ul>
                {!plan.current && (
                  <Button variant="outline" size="sm" className="mt-3 w-full text-xs bg-transparent">
                    {plan.name === "Pro" ? "Upgrade" : "Downgrade"}
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Settings Options */}
        <Card className="border-border/50">
          <CardContent className="divide-y divide-border p-0">
            {settingsOptions.map((option) => {
              const Icon = option.icon
              return (
                <button
                  key={option.label}
                  className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-secondary/50"
                >
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{option.label}</p>
                    <p className="text-xs text-muted-foreground">{option.description}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>
              )
            })}
          </CardContent>
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive bg-transparent"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Log Out
        </Button>
    </div>
  </Reveal>

      <BottomNav active="settings" />
    </main>
  )
}
