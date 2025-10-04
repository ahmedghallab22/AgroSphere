import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AuthHeader } from "@/components/auth-header"
import { TrendingUp, TrendingDown, Droplets, DollarSign, Leaf } from "lucide-react"
import { WeeklySummaryChart } from "@/components/weekly-summary-chart"
import { SavingsComparison } from "@/components/savings-comparison"
import { Reveal } from "@/components/ui/reveal"

export default function InsightsPage() {
  const weeklyStats = [
    {
      icon: Leaf,
      label: "Avg Crop Health",
      value: "89%",
      change: "+3%",
      trend: "up",
      color: "text-chart-2",
      bg: "bg-chart-2/10",
    },
    {
      icon: Droplets,
      label: "Water Usage",
      value: "1,240L",
      change: "-8%",
      trend: "down",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: DollarSign,
      label: "Cost Savings",
      value: "$340",
      change: "+15%",
      trend: "up",
      color: "text-chart-1",
      bg: "bg-chart-1/10",
    },
  ]

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Header */}
      <AuthHeader title="Insights & Reports" subtitle="Track your farm performance" />

  {/* Content */}
  <Reveal className="delay-100">
  <div className="mx-auto max-w-md space-y-4 p-4">
        {/* Weekly Summary Stats */}
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold">This Week</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {weeklyStats.map((stat) => {
              const Icon = stat.icon
              const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/30 p-3"
                >
                  <div className={`rounded-lg ${stat.bg} p-2.5`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm font-medium ${stat.trend === "up" ? "text-chart-2" : "text-primary"}`}
                  >
                    <TrendIcon className="h-4 w-4" />
                    {stat.change}
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Weekly Performance Chart */}
        <WeeklySummaryChart />

        {/* Savings Comparison */}
        <SavingsComparison />
  </div>
  </Reveal>

      <BottomNav active="insights" />
    </main>
  )
}
