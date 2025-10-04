import { Card, CardContent } from "@/components/ui/card"
import { Droplets, Leaf, TrendingUp, MapPin } from "lucide-react"

export function QuickStats() {
  const stats = [
    {
      icon: MapPin,
      label: "Total Area",
      value: "247",
      unit: "acres",
      color: "text-chart-1",
      bg: "bg-chart-1/10",
    },
    {
      icon: Leaf,
      label: "Crop Health",
      value: "89%",
      unit: "avg",
      color: "text-chart-2",
      bg: "bg-chart-2/10",
    },
    {
      icon: Droplets,
      label: "Soil Moisture",
      value: "68%",
      unit: "optimal",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: TrendingUp,
      label: "Active Fields",
      value: "12",
      unit: "fields",
      color: "text-chart-3",
      bg: "bg-chart-3/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-4">
              <div className={`mb-3 inline-flex rounded-lg ${stat.bg} p-2.5`}>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xs font-medium text-primary">{stat.unit}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
