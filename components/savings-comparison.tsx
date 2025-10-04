import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowDown, Droplets, Sprout, DollarSign } from "lucide-react"

export function SavingsComparison() {
  const comparisons = [
    {
      icon: Droplets,
      label: "Water Savings",
      before: "1,850L",
      after: "1,240L",
      savings: "33%",
      color: "text-primary",
    },
    {
      icon: Sprout,
      label: "Fertilizer Usage",
      before: "45kg",
      after: "32kg",
      savings: "29%",
      color: "text-chart-2",
    },
    {
      icon: DollarSign,
      label: "Monthly Cost",
      before: "$890",
      after: "$550",
      savings: "38%",
      color: "text-chart-1",
    },
  ]

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Before vs After</CardTitle>
        <p className="text-xs text-muted-foreground">Savings since using satellite system</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {comparisons.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${item.color}`} />
                <p className="text-sm font-medium text-foreground">{item.label}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 rounded-lg bg-secondary/50 p-3 text-center">
                  <p className="text-xs text-muted-foreground">Before</p>
                  <p className="text-lg font-bold text-foreground">{item.before}</p>
                </div>
                <ArrowDown className="h-5 w-5 text-chart-2" />
                <div className="flex-1 rounded-lg bg-chart-2/10 p-3 text-center">
                  <p className="text-xs text-muted-foreground">After</p>
                  <p className="text-lg font-bold text-foreground">{item.after}</p>
                </div>
                <div className="rounded-lg bg-chart-2/20 px-3 py-2">
                  <p className="text-sm font-bold text-chart-2">-{item.savings}</p>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
