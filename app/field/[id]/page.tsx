"use client"

import { AuthGuard } from "@/components/auth-guard"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AuthHeader } from "@/components/auth-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Droplets, Thermometer, Wind, Sun, AlertTriangle, Download, Share2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const fieldData = {
  "1": {
    name: "North Field",
    acres: 85,
    cropType: "Wheat",
    health: 85,
    status: "Active Growth",
    planted: "March 15, 2025",
  },
  "2": {
    name: "South Field",
    acres: 120,
    cropType: "Corn",
    health: 92,
    status: "Ready to Harvest",
    planted: "February 28, 2025",
  },
  "3": {
    name: "East Field",
    acres: 42,
    cropType: "Soybeans",
    health: 78,
    status: "Recently Planted",
    planted: "April 2, 2025",
  },
  "4": {
    name: "West Field",
    acres: 95,
    cropType: "Barley",
    health: 88,
    status: "Active Growth",
    planted: "March 20, 2025",
  },
}

const vegetationIndices = [
  {
    name: "NDVI",
    value: "0.82",
    description: "Normalized Difference Vegetation Index",
    status: "Healthy",
    color: "text-primary",
  },
  {
    name: "NDWI",
    value: "0.45",
    description: "Normalized Difference Water Index",
    status: "Adequate",
    color: "text-chart-3",
  },
  { name: "EVI", value: "0.76", description: "Enhanced Vegetation Index", status: "Good", color: "text-chart-2" },
]

function FieldDetailContent({ params }: { params: { id: string } }) {
  const field = fieldData[params.id as keyof typeof fieldData] || fieldData["1"]

  const metrics = [
    { icon: Droplets, label: "Soil Moisture", value: "68%", status: "Optimal", color: "text-chart-3" },
    { icon: Thermometer, label: "Temperature", value: "24°C", status: "Good", color: "text-chart-1" },
    { icon: Wind, label: "Wind Speed", value: "12 km/h", status: "Moderate", color: "text-chart-4" },
    { icon: Sun, label: "UV Index", value: "6", status: "High", color: "text-chart-5" },
  ]

  const recommendations = [
    {
      title: "Irrigation Needed",
      description: "Water in 2 days, early morning (6-8 AM) preferred for optimal absorption",
      priority: "medium",
      action: "Schedule Irrigation",
    },
    {
      title: "Fertilizer Application",
      description: "Apply nitrogen-rich fertilizer next week. Recommended: 50kg/acre",
      priority: "low",
      action: "Add to Calendar",
    },
    {
      title: "Pest Alert",
      description: "Aphid activity detected in sector B3. Immediate inspection recommended",
      priority: "high",
      action: "View Details",
    },
  ]

  const historicalData = [
    { date: "Apr 10", ndvi: 0.82, ndwi: 0.45, evi: 0.76 },
    { date: "Apr 3", ndvi: 0.79, ndwi: 0.42, evi: 0.73 },
    { date: "Mar 27", ndvi: 0.75, ndwi: 0.4, evi: 0.7 },
    { date: "Mar 20", ndvi: 0.71, ndwi: 0.38, evi: 0.67 },
    { date: "Mar 13", ndvi: 0.68, ndwi: 0.35, evi: 0.64 },
  ]

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-primary">
        <div className="mx-auto max-w-2xl px-4 py-4">
          <Link href="/fields">
            <Button
              variant="ghost"
              size="sm"
              className="mb-3 -ml-2 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Fields
            </Button>
          </Link>
        </div>
        <AuthHeader title={field.name} subtitle={`${field.acres} acres • ${field.cropType} • Planted ${field.planted}`} />
      </div>

      {/* Content */}
      <div className="mx-auto max-w-2xl space-y-4 p-4">
        {/* Satellite Image with Health Score */}
        <Card className="overflow-hidden border-border/50">
          <CardContent className="p-0">
            <div className="relative aspect-video w-full">
              <Image
                src="/satellite-view-of-agricultural-farmland-with-green.jpg"
                alt={`Satellite view of ${field.name}`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute right-4 top-4 rounded-xl bg-card/95 px-4 py-3 backdrop-blur-sm shadow-lg">
                <p className="text-xs text-muted-foreground mb-1">Health Score</p>
                <p className="text-3xl font-bold text-foreground">{field.health}%</p>
                <Badge className="mt-2" variant={field.health >= 85 ? "default" : "secondary"}>
                  {field.status}
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 text-primary-foreground">
                <p className="text-xs opacity-80">Last updated: 2 hours ago</p>
                <p className="text-xs opacity-80">Source: Sentinel-2</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for different views */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="indices">Indices</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-4">
            {/* Real-time Metrics */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">Real-time Environmental Data</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                {metrics.map((metric) => {
                  const Icon = metric.icon
                  return (
                    <div key={metric.label} className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                      <Icon className={`mb-2 h-5 w-5 ${metric.color}`} />
                      <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{metric.label}</p>
                      <p className="mt-2 text-xs font-medium text-primary">{metric.status}</p>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">Actionable Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div key={index} className="rounded-lg border border-border/50 bg-card p-4">
                    <div className="mb-2 flex items-start justify-between">
                      <div className="flex items-start gap-2">
                        {rec.priority === "high" && <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />}
                        <div>
                          <p className="text-sm font-semibold text-foreground">{rec.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          rec.priority === "high" ? "destructive" : rec.priority === "medium" ? "default" : "secondary"
                        }
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                    <Button size="sm" variant="outline" className="mt-3 w-full bg-transparent">
                      {rec.action}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="indices" className="space-y-4 mt-4">
            {/* Vegetation Indices */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">Vegetation Health Indices</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {vegetationIndices.map((index) => (
                  <div key={index.name} className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-lg font-bold text-foreground">{index.name}</p>
                        <p className="text-xs text-muted-foreground">{index.description}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-3xl font-bold ${index.color}`}>{index.value}</p>
                        <Badge variant="outline" className="mt-1">
                          {index.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="mt-3 h-2 w-full rounded-full bg-secondary overflow-hidden">
                      <div
                        className={`h-full ${index.color.replace("text-", "bg-")}`}
                        style={{ width: `${Number.parseFloat(index.value) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Index Explanation */}
            <Card className="border-border/50 bg-muted/30">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">About these indices:</strong> NDVI measures vegetation greenness,
                  NDWI indicates water content, and EVI provides enhanced sensitivity in high biomass regions. Values
                  closer to 1.0 indicate healthier vegetation.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-4 mt-4">
            {/* Historical Trends */}
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">Historical Trends (Last 30 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {historicalData.map((data, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-secondary/20"
                    >
                      <div className="text-sm font-medium text-foreground">{data.date}</div>
                      <div className="flex gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">NDVI:</span>{" "}
                          <span className="font-semibold text-primary">{data.ndvi}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">NDWI:</span>{" "}
                          <span className="font-semibold text-chart-3">{data.ndwi}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">EVI:</span>{" "}
                          <span className="font-semibold text-chart-2">{data.evi}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  View Full Report
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav active="fields" />
    </main>
  )
}

export default function FieldDetailsPage({ params }: { params: { id: string } }) {
  return (
    <AuthGuard>
      <FieldDetailContent params={params} />
    </AuthGuard>
  )
}
