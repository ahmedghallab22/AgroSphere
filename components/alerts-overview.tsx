import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Droplets, Bug, Sprout } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function AlertsOverview() {
  const alerts = [
    {
      icon: Droplets,
      title: "Irrigation Needed",
      field: "North Field",
      severity: "warning",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: Bug,
      title: "Pest Detection",
      field: "South Field - Sector B3",
      severity: "alert",
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
    {
      icon: Sprout,
      title: "Fertilization Due",
      field: "East Field",
      severity: "info",
      color: "text-chart-2",
      bg: "bg-chart-2/10",
    },
  ]

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Active Alerts</CardTitle>
          <Link href="/notifications">
            <Button variant="ghost" size="sm" className="h-8 text-xs">
              View All
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert, index) => {
          const Icon = alert.icon
          return (
            <div key={index} className="flex items-start gap-3 rounded-lg border border-border/50 bg-card p-3">
              <div className={`rounded-lg ${alert.bg} p-2`}>
                <Icon className={`h-4 w-4 ${alert.color}`} />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-semibold text-foreground">{alert.title}</p>
                <p className="text-xs text-muted-foreground">{alert.field}</p>
              </div>
              <AlertTriangle className={`h-4 w-4 ${alert.color}`} />
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
