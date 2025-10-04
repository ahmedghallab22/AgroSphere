"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { date: "Jan", north: 72, south: 85, east: 68 },
  { date: "Feb", north: 75, south: 87, east: 71 },
  { date: "Mar", north: 78, south: 89, east: 74 },
  { date: "Apr", north: 82, south: 90, east: 76 },
  { date: "May", north: 85, south: 92, east: 78 },
  { date: "Jun", north: 85, south: 92, east: 78 },
]

export function FieldAnalyticsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Crop Health Trends</CardTitle>
        <p className="text-sm text-muted-foreground">6-month health score comparison across all fields</p>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            north: {
              label: "North Field",
              color: "hsl(var(--chart-1))",
            },
            south: {
              label: "South Field",
              color: "hsl(var(--chart-2))",
            },
            east: {
              label: "East Field",
              color: "hsl(var(--chart-3))",
            },
          }}
          className="h-[350px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[60, 100]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="line" />
              <Line
                type="monotone"
                dataKey="north"
                stroke="var(--color-north)"
                strokeWidth={2}
                dot={{ fill: "var(--color-north)", r: 4 }}
                name="North Field"
              />
              <Line
                type="monotone"
                dataKey="south"
                stroke="var(--color-south)"
                strokeWidth={2}
                dot={{ fill: "var(--color-south)", r: 4 }}
                name="South Field"
              />
              <Line
                type="monotone"
                dataKey="east"
                stroke="var(--color-east)"
                strokeWidth={2}
                dot={{ fill: "var(--color-east)", r: 4 }}
                name="East Field"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
