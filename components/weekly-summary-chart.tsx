"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { day: "Mon", health: 85 },
  { day: "Tue", health: 87 },
  { day: "Wed", health: 86 },
  { day: "Thu", health: 88 },
  { day: "Fri", health: 89 },
  { day: "Sat", health: 90 },
  { day: "Sun", health: 89 },
]

export function WeeklySummaryChart() {
  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Weekly Crop Health</CardTitle>
        <p className="text-xs text-muted-foreground">Average health score across all fields</p>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            health: {
              label: "Health Score",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[200px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[70, 100]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="health" fill="var(--color-health)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
