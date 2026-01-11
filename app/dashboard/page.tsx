"use client"

import { useTubeMill } from "@/lib/hooks/use-tube-mill"
import { useRulesEngine } from "@/lib/hooks/use-rules-engine"
import { KPICard } from "@/components/dashboard/kpi-card"
import { AlertsPanel } from "@/components/dashboard/alerts-panel"
import { RecommendationsPanel } from "@/components/dashboard/recommendations-panel"
import { Card } from "@/components/ui/card"

export default function DashboardPage() {
  const { isLoaded, orders, shifts, kpis, mills } = useTubeMill()
  const { rulesEngine, alerts, resolveAlert, getSummary } = useRulesEngine()

  if (!isLoaded) {
    return <div className="p-8">Loading...</div>
  }

  // Calculate summary KPIs
  const activeOrders = orders.filter((o) => o.status === "in-progress").length
  const completedOrders = orders.filter((o) => o.status === "completed").length

  const recentKpis = kpis.slice(-10)
  const avgYield =
    recentKpis.length > 0
      ? Math.round((recentKpis.reduce((sum, k) => sum + k.yield, 0) / recentKpis.length) * 100) / 100
      : 0

  const avgScrapRate =
    recentKpis.length > 0
      ? Math.round((recentKpis.reduce((sum, k) => sum + k.scrapRate, 0) / recentKpis.length) * 100) / 100
      : 0

  const avgEfficiency =
    recentKpis.length > 0
      ? Math.round((recentKpis.reduce((sum, k) => sum + k.efficiency, 0) / recentKpis.length) * 100) / 100
      : 0

  const operationalMills = mills.filter((m) => m.status === "operational").length
  const totalDowntime = shifts.reduce((sum, s) => sum + s.downtime, 0)
  const recentDowntimes = recentKpis.map((k) => k.downtime)

  const currentSpeed = recentKpis.length > 0 ? recentKpis[recentKpis.length - 1].actualSpeed : 0
  const targetSpeed = recentKpis.length > 0 ? recentKpis[recentKpis.length - 1].targetSpeed : 0

  const alertSummary = getSummary()

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground">Production Dashboard</h1>
          <p className="text-muted-foreground mt-2">Real-time monitoring with intelligent alerts and recommendations</p>
        </div>

        {/* Alert Summary */}
        {alertSummary.total > 0 && (
          <Card className="p-4 bg-destructive/5 border-destructive/30">
            <div className="flex items-center gap-4">
              <div className="text-2xl font-bold text-destructive">{alertSummary.total}</div>
              <div className="flex-1">
                <p className="font-semibold">
                  {alertSummary.critical} Critical • {alertSummary.warning} Warnings
                </p>
                <p className="text-sm text-muted-foreground">Active alerts require attention</p>
              </div>
            </div>
          </Card>
        )}

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard label="Active Orders" value={activeOrders} status={activeOrders > 0 ? "good" : "warning"} />
          <KPICard
            label="Average Yield"
            value={avgYield}
            unit="%"
            target={95}
            status={avgYield >= 95 ? "good" : avgYield >= 90 ? "warning" : "critical"}
          />
          <KPICard
            label="Scrap Rate"
            value={avgScrapRate}
            unit="%"
            status={avgScrapRate < 5 ? "good" : avgScrapRate < 10 ? "warning" : "critical"}
          />
          <KPICard
            label="Efficiency"
            value={avgEfficiency}
            unit="%"
            target={85}
            status={avgEfficiency >= 85 ? "good" : avgEfficiency >= 75 ? "warning" : "critical"}
          />
        </div>

        {/* Alerts Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Active Alerts & Issues</h2>
          <AlertsPanel alerts={alerts} onResolve={resolveAlert} />
        </div>

        {/* Recommendations */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Smart Recommendations</h2>
          <RecommendationsPanel
            rulesEngine={rulesEngine}
            currentSpeed={currentSpeed}
            targetSpeed={targetSpeed}
            avgYield={avgYield}
            avgScrapRate={avgScrapRate}
            recentDowntime={recentDowntimes}
          />
        </div>

        {/* Production Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-lg font-bold mb-4">Production Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-muted-foreground">Completed Orders</span>
                <span className="text-2xl font-bold text-primary">{completedOrders}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border">
                <span className="text-muted-foreground">Total Shift Logs</span>
                <span className="text-2xl font-bold text-primary">{shifts.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total Downtime</span>
                <span className="text-2xl font-bold text-primary">{totalDowntime} min</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentKpis
                .slice(-5)
                .reverse()
                .map((kpi) => (
                  <div key={kpi.id} className="flex justify-between items-center text-sm pb-2 border-b border-border">
                    <div>
                      <p className="font-medium capitalize">{kpi.shift} Shift</p>
                      <p className="text-xs text-muted-foreground">{kpi.recordDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{kpi.yield}% yield</p>
                      <p className="text-xs text-muted-foreground">{kpi.scrapRate}% scrap</p>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        </div>
      </div>
    </main>
  )
}
