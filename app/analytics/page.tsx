"use client"

import { useTubeMill } from "@/lib/hooks/use-tube-mill"
import { Card } from "@/components/ui/card"
import { useEffect } from "react"

export default function AnalyticsPage() {
  const { isLoaded, kpis } = useTubeMill()

  useEffect(() => {
    if (kpis.length > 0) {
      console.log("[v0] First KPI record:", kpis[0])
      console.log("[v0] Has piecesProduced:", "piecesProduced" in kpis[0])
      console.log("[v0] Has scrapCount:", "scrapCount" in kpis[0])
    }
  }, [kpis])

  if (!isLoaded) return <div className="p-8">Loading...</div>

  const metrics = kpis.slice(-20) // Last 20 shifts

  const avgYield = metrics.length > 0 ? metrics.reduce((sum, k) => sum + k.yield, 0) / metrics.length : 0
  const avgScrapRate = metrics.length > 0 ? metrics.reduce((sum, k) => sum + k.scrapRate, 0) / metrics.length : 0
  const avgEfficiency = metrics.length > 0 ? metrics.reduce((sum, k) => sum + k.efficiency, 0) / metrics.length : 0
  const avgProductionRate =
    metrics.length > 0 ? metrics.reduce((sum, k) => sum + k.productionRate, 0) / metrics.length : 0
  const totalDowntime = metrics.length > 0 ? metrics.reduce((sum, k) => sum + k.downtime, 0) : 0
  const totalProduced = metrics.length > 0 ? metrics.reduce((sum, k) => sum + k.piecesProduced, 0) : 0
  const totalScrap = metrics.length > 0 ? metrics.reduce((sum, k) => sum + k.scrapCount, 0) : 0

  const maxYield = metrics.length > 0 ? Math.max(...metrics.map((k) => k.yield)) : 0
  const minYield = metrics.length > 0 ? Math.min(...metrics.map((k) => k.yield)) : 0
  const maxScrap = metrics.length > 0 ? Math.max(...metrics.map((k) => k.scrapRate)) : 0

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Analytics & Insights</h1>
          <p className="text-muted-foreground mt-2">Analyze trends and performance metrics (Last 20 shifts)</p>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Avg Yield</p>
            <p className="text-2xl font-bold text-primary">{avgYield.toFixed(2)}%</p>
            <p className="text-xs text-muted-foreground mt-2">
              Range: {minYield.toFixed(1)}% - {maxYield.toFixed(1)}%
            </p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Avg Scrap Rate</p>
            <p className="text-2xl font-bold text-red-500">{avgScrapRate.toFixed(2)}%</p>
            <p className="text-xs text-muted-foreground mt-2">Max: {maxScrap.toFixed(1)}%</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Avg Efficiency</p>
            <p className="text-2xl font-bold text-blue-500">{avgEfficiency.toFixed(2)}%</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Production Rate</p>
            <p className="text-2xl font-bold text-green-500">{avgProductionRate.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground mt-2">pieces/hour</p>
          </Card>

          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Total Downtime</p>
            <p className="text-2xl font-bold text-orange-500">{totalDowntime}</p>
            <p className="text-xs text-muted-foreground mt-2">minutes</p>
          </Card>
        </div>

        {/* Detailed Metrics Table */}
        <Card className="p-6 overflow-x-auto">
          <h2 className="text-lg font-bold mb-4">Detailed Shift Metrics</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-4">Date</th>
                <th className="text-center py-2 px-4">Shift</th>
                <th className="text-center py-2 px-4">Produced</th>
                <th className="text-center py-2 px-4">Scrap</th>
                <th className="text-center py-2 px-4">Yield %</th>
                <th className="text-center py-2 px-4">Scrap %</th>
                <th className="text-center py-2 px-4">Efficiency %</th>
                <th className="text-center py-2 px-4">Downtime (min)</th>
                <th className="text-center py-2 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {metrics
                .slice()
                .reverse()
                .map((kpi) => {
                  let status = "good"
                  if (kpi.yield < 85 || kpi.scrapRate > 10) status = "critical"
                  else if (kpi.yield < 90 || kpi.scrapRate > 5) status = "warning"

                  return (
                    <tr key={kpi.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4">{kpi.recordDate}</td>
                      <td className="text-center py-3 px-4 capitalize">{kpi.shift}</td>
                      <td className="text-center py-3 px-4 font-semibold text-green-600">{kpi.piecesProduced}</td>
                      <td className="text-center py-3 px-4 font-semibold text-red-600">{kpi.scrapCount}</td>
                      <td className="text-center py-3 px-4 font-semibold">{kpi.yield.toFixed(2)}%</td>
                      <td className="text-center py-3 px-4">{kpi.scrapRate.toFixed(2)}%</td>
                      <td className="text-center py-3 px-4">{kpi.efficiency.toFixed(2)}%</td>
                      <td className="text-center py-3 px-4">{kpi.downtime}</td>
                      <td className="text-center py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            status === "good"
                              ? "bg-green-500/20 text-green-400"
                              : status === "warning"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
            </tbody>
          </table>
        </Card>
      </div>
    </main>
  )
}
