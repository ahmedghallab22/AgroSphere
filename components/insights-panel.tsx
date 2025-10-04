import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplets, Thermometer, Wind, Sun, TrendingUp, AlertTriangle } from "lucide-react"

export function InsightsPanel() {
  const insights = [
    {
      icon: Droplets,
      label: "Soil Moisture",
      value: "68%",
      status: "Optimal",
      trend: "+2%",
      color: "text-primary",
    },
    {
      icon: Thermometer,
      label: "Temperature",
      value: "24°C",
      status: "Good",
      trend: "+1°C",
      color: "text-accent",
    },
    {
      icon: Wind,
      label: "Wind Speed",
      value: "12 km/h",
      status: "Moderate",
      trend: "−3 km/h",
      color: "text-chart-2",
    },
    {
      icon: Sun,
      label: "UV Index",
      value: "7",
      status: "High",
      trend: "+1",
      color: "text-chart-3",
    },
  ]

  const alerts = [
    {
      title: "Irrigation Recommended",
      description: "North field moisture dropping below optimal",
      severity: "warning",
    },
    {
      title: "Pest Detection",
      description: "Unusual activity detected in sector B3",
      severity: "alert",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Field Insights</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          {insights.map((insight) => {
            const Icon = insight.icon
            return (
              <div key={insight.label} className="rounded-lg border border-border bg-secondary/50 p-4">
                <div className="flex items-start justify-between">
                  <Icon className={`h-5 w-5 ${insight.color}`} />
                  <span className="text-xs text-muted-foreground">{insight.trend}</span>
                </div>
                <div className="mt-3">
                  <div className="text-2xl font-bold text-foreground">{insight.value}</div>
                  <div className="text-sm text-muted-foreground">{insight.label}</div>
                  <div className="mt-1 text-xs font-medium text-primary">{insight.status}</div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Crop Health Summary */}
        <div className="rounded-lg border border-border bg-secondary/50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Overall Crop Health</h3>
            <TrendingUp className="h-4 w-4 text-primary" />
          </div>
          <div className="space-y-3">
            <div>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">North Field</span>
                <span className="font-medium text-foreground">85%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[85%] rounded-full bg-primary"></div>
              </div>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">South Field</span>
                <span className="font-medium text-foreground">92%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[92%] rounded-full bg-primary"></div>
              </div>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">East Field</span>
                <span className="font-medium text-foreground">78%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[78%] rounded-full bg-accent"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Active Alerts</h3>
          {alerts.map((alert, index) => (
            <div key={index} className="flex gap-3 rounded-lg border border-border bg-secondary/50 p-3">
              <AlertTriangle className="h-5 w-5 shrink-0 text-accent" />
              <div className="flex-1">
                <div className="font-medium text-foreground">{alert.title}</div>
                <div className="text-sm text-muted-foreground">{alert.description}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
