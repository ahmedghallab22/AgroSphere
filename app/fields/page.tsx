"use client"

import { AuthGuard } from "@/components/auth-guard"
import { AuthHeader } from "@/components/auth-header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, MapPin, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/ui/reveal"

const fields = [
  {
    id: 1,
    name: "North Field",
    acres: 85,
    cropType: "Wheat",
    health: 85,
    status: "Active Growth",
    statusColor: "text-primary",
    lastUpdate: "2 hours ago",
    alerts: 0,
  },
  {
    id: 2,
    name: "South Field",
    acres: 120,
    cropType: "Corn",
    health: 92,
    status: "Ready to Harvest",
    statusColor: "text-chart-2",
    lastUpdate: "1 hour ago",
    alerts: 0,
  },
  {
    id: 3,
    name: "East Field",
    acres: 42,
    cropType: "Soybeans",
    health: 78,
    status: "Recently Planted",
    statusColor: "text-chart-3",
    lastUpdate: "3 hours ago",
    alerts: 1,
  },
  {
    id: 4,
    name: "West Field",
    acres: 95,
    cropType: "Barley",
    health: 88,
    status: "Active Growth",
    statusColor: "text-primary",
    lastUpdate: "4 hours ago",
    alerts: 0,
  },
]

function FieldsContent() {
  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Header */}
      <AuthHeader
        title="My Fields"
        subtitle={`${fields.length} fields • ${fields.reduce((acc, f) => acc + f.acres, 0)} total acres`}
        right={
          <Button size="sm" variant="secondary" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Field
          </Button>
        }
      />

    {/* Content */}
  <Reveal className="delay-100">
  <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 lg:max-w-4xl space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">
                {fields.reduce((acc, f) => acc + (f.health >= 85 ? 1 : 0), 0)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">Healthy</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-chart-2">
                {fields.reduce((acc, f) => acc + (f.health >= 70 && f.health < 85 ? 1 : 0), 0)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">Moderate</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-destructive">{fields.reduce((acc, f) => acc + f.alerts, 0)}</div>
              <div className="text-xs text-muted-foreground mt-1">Alerts</div>
            </CardContent>
          </Card>
        </div>

        {/* Field List */}
        <div className="space-y-3">
          {fields.map((field) => (
            <Link key={field.id} href={`/field/${field.id}`}>
              <Card className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-foreground">{field.name}</h3>
                        {field.alerts > 0 && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
                            {field.alerts}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>
                          {field.acres} acres • {field.cropType}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">{field.health}%</div>
                      <div className="text-xs text-muted-foreground">Health</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {field.health >= 85 ? (
                        <CheckCircle className="h-4 w-4 text-primary" />
                      ) : field.health >= 70 ? (
                        <TrendingUp className="h-4 w-4 text-chart-2" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-destructive" />
                      )}
                      <span className={`text-sm font-medium ${field.statusColor}`}>{field.status}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Updated {field.lastUpdate}</span>
                  </div>

                  {/* Health Bar */}
                  <div className="mt-3 h-2 w-full rounded-full bg-secondary overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        field.health >= 85 ? "bg-primary" : field.health >= 70 ? "bg-chart-2" : "bg-destructive"
                      }`}
                      style={{ width: `${field.health}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
    </div>
  </Reveal>

      <BottomNav active="fields" />
    </main>
  )
}

export default function FieldsPage() {
  return (
    <AuthGuard>
      <FieldsContent />
    </AuthGuard>
  )
}
