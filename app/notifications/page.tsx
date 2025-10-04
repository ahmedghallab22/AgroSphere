import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AuthHeader } from "@/components/auth-header"
import { Droplets, Bug, Sprout, AlertTriangle, CheckCircle2, Clock } from "lucide-react"
import { Reveal } from "@/components/ui/reveal"

export default function NotificationsPage() {
  const notifications = [
    {
      icon: Droplets,
      title: "Irrigation Needed",
      field: "North Field",
      time: "2 hours ago",
      severity: "warning",
      color: "text-primary",
      bg: "bg-primary/10",
      actionTaken: false,
    },
    {
      icon: Bug,
      title: "Pest Detection Alert",
      field: "South Field - Sector B3",
      time: "5 hours ago",
      severity: "alert",
      color: "text-destructive",
      bg: "bg-destructive/10",
      actionTaken: false,
    },
    {
      icon: Sprout,
      title: "Fertilization Due",
      field: "East Field",
      time: "1 day ago",
      severity: "info",
      color: "text-chart-2",
      bg: "bg-chart-2/10",
      actionTaken: false,
    },
    {
      icon: Droplets,
      title: "Water Stress Detected",
      field: "North Field - Sector A2",
      time: "2 days ago",
      severity: "warning",
      color: "text-primary",
      bg: "bg-primary/10",
      actionTaken: true,
    },
    {
      icon: AlertTriangle,
      title: "Low Soil Nutrients",
      field: "East Field",
      time: "3 days ago",
      severity: "info",
      color: "text-chart-3",
      bg: "bg-chart-3/10",
      actionTaken: true,
    },
  ]

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Header */}
      <AuthHeader title="Notifications" subtitle="Stay updated on field conditions" />

    {/* Content */}
  <Reveal className="delay-100">
  <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 lg:max-w-3xl space-y-3">
        {notifications.map((notification, index) => {
          const Icon = notification.icon
          return (
            <Card key={index} className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`rounded-lg ${notification.bg} p-2.5`}>
                    <Icon className={`h-5 w-5 ${notification.color}`} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{notification.title}</p>
                      <p className="text-xs text-muted-foreground">{notification.field}</p>
                      <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {notification.time}
                      </div>
                    </div>
                    {notification.actionTaken ? (
                      <div className="flex items-center gap-2 text-xs text-chart-2">
                        <CheckCircle2 className="h-4 w-4" />
                        <span className="font-medium">Action Taken</span>
                      </div>
                    ) : (
                      <Button size="sm" className="h-8 w-full text-xs">
                        Mark as Resolved
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
    </div>
  </Reveal>

      <BottomNav active="notifications" />
    </main>
  )
}
