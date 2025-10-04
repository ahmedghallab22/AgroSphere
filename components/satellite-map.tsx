"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export function SatelliteMap() {
  const fields = [
    { id: 1, name: "North Field", acres: 85, health: 85, color: "bg-primary", position: "left-[28%] top-[35%]" },
    { id: 2, name: "South Field", acres: 120, health: 92, color: "bg-chart-2", position: "left-[58%] top-[55%]" },
    { id: 3, name: "East Field", acres: 42, health: 78, color: "bg-chart-3", position: "left-[45%] top-[68%]" },
  ]

  const years = [2023, 2024, 2025, 2026]
  const months = useMemo(
    () => [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    [],
  )

  const [year, setYear] = useState<number>(2025)
  const [startMonth, setStartMonth] = useState<number>(1)
  const [endMonth, setEndMonth] = useState<number>(9)

  // helpers to update months while keeping invariant endMonth >= startMonth
  const handleStartMonthChange = (m: number) => {
    setStartMonth(m)
    if (m > endMonth) setEndMonth(m)
  }

  const handleEndMonthChange = (m: number) => {
    if (m < startMonth) setStartMonth(m)
    setEndMonth(m)
  }

  // compute status distribution (simple deterministic formula so values change with selection)
  function computeStatusDistribution(y: number, s: number, e: number) {
    const baseActive = 55
    const baseReady = 30
    const baseRecent = 15

    const yearFactor = (y - 2023) * 2 // newer years slightly increase activity
    const rangeLen = Math.max(1, e - s + 1)
    const rangeFactor = rangeLen - 6 // longer ranges shift slightly toward active

    let active = baseActive + yearFactor + Math.round(rangeFactor * 1)
    let ready = baseReady + Math.round(yearFactor / 2) - Math.round(rangeFactor * 0.5)
    let recent = baseRecent - Math.round(yearFactor / 2) - Math.round(rangeFactor * 0.5)

    // normalize and clamp
    active = Math.max(5, Math.min(90, active))
    ready = Math.max(3, Math.min(90, ready))
    recent = Math.max(0, Math.min(90, recent))

    const sum = active + ready + recent
    if (sum !== 100) {
      // scale proportionally to sum to reach 100
      const factor = 100 / sum
      active = Math.round(active * factor)
      ready = Math.round(ready * factor)
      recent = 100 - active - ready
    }

    return { active, ready, recent }
  }

  // image URL updated with query params so the browser updates on change (simulation)
  const imageSrc = `/satellite-view-of-agricultural-farmland-with-green.jpg?y=${year}&s=${startMonth}&e=${endMonth}`

  return (
  <Card className="border-border/50 overflow-visible">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Field Map</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* Responsive map container: padding-bottom controls aspect ratio on different breakpoints */}
        <div className="relative w-full pb-[75%] sm:pb-[60%] md:pb-[50%] overflow-hidden">
          <img
            src={imageSrc}
            alt={`Satellite view of farmland ${year} months ${startMonth}-${endMonth}`}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Time controls (year + month range) */}
          <div className="absolute top-3 right-3 z-50 rounded-lg bg-card/95 p-2 shadow-md backdrop-blur-sm flex items-center gap-2">
            <label className="sr-only">Year</label>
            <select
              aria-label="Year"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="text-sm bg-transparent p-1"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>

            <label className="sr-only">Start month</label>
            <select
              aria-label="Start month"
              value={startMonth}
              onChange={(e) => handleStartMonthChange(Number(e.target.value))}
              className="text-sm bg-transparent p-1"
            >
              {months.map((m, idx) => (
                <option key={m} value={idx + 1}>
                  {m}
                </option>
              ))}
            </select>

            <span className="text-xs text-muted-foreground">—</span>

            <label className="sr-only">End month</label>
            <select
              aria-label="End month"
              value={endMonth}
              onChange={(e) => handleEndMonthChange(Number(e.target.value))}
              className="text-sm bg-transparent p-1"
            >
              {months.map((m, idx) => (
                <option key={m} value={idx + 1}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div className="absolute inset-0 bg-background/30 z-10" />

          {fields.map((field) => (
            <Link
              key={field.id}
              href={`/field/${field.id}`}
              className={`${field.position} absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer`}
            >
              <div
                className={`flex h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 items-center justify-center rounded-full ${field.color} shadow-lg ring-4 ring-background/50 transition-transform hover:scale-110`}
              >
                <div className="text-center">
                  <p className="text-xs font-bold text-background">{field.health}%</p>
                </div>
              </div>
            </Link>
          ))}

          {/* Legend */}
          {(() => {
            const { active, ready, recent } = computeStatusDistribution(year, startMonth, endMonth)
            return (
              <div className="absolute bottom-4 left-4 right-4 sm:inset-x-auto sm:left-4 sm:right-auto z-40 rounded-lg bg-card/95 p-3 shadow-lg backdrop-blur-sm w-auto sm:w-56 md:w-64">
                <p className="mb-2 text-xs font-semibold text-foreground">Field Status 5 months ago</p>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-primary"></div>
                      <span className="text-muted-foreground">Active Growth</span>
                    </div>
                    <div className="text-xs font-medium text-foreground">{active}%</div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-chart-2"></div>
                      <span className="text-muted-foreground">Ready to Harvest</span>
                    </div>
                    <div className="text-xs font-medium text-foreground">{ready}%</div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-chart-3"></div>
                      <span className="text-muted-foreground">Recently Planted</span>
                    </div>
                    <div className="text-xs font-medium text-foreground">{recent}%</div>
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      </CardContent>
    </Card>
  )
}
