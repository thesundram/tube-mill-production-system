"use client"

import { PaletteIcon as AlertIcon, AlertTriangle, AlertCircle, CheckCircle2, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Alert } from "@/lib/rules-engine"

interface AlertsPanelProps {
  alerts: Alert[]
  onResolve: (alertId: string) => void
}

export function AlertsPanel({ alerts, onResolve }: AlertsPanelProps) {
  const getIcon = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return <AlertIcon className="text-destructive" size={20} />
      case "warning":
        return <AlertTriangle className="text-yellow-500" size={20} />
      case "info":
        return <AlertCircle className="text-blue-500" size={20} />
    }
  }

  const getSeverityColor = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return "bg-destructive/10 border-destructive/30"
      case "warning":
        return "bg-yellow-500/10 border-yellow-500/30"
      case "info":
        return "bg-blue-500/10 border-blue-500/30"
    }
  }

  const getCategoryBadge = (category: Alert["category"]) => {
    const colors: Record<Alert["category"], string> = {
      yield: "bg-blue-500/20 text-blue-400",
      scrap: "bg-red-500/20 text-red-400",
      speed: "bg-purple-500/20 text-purple-400",
      downtime: "bg-orange-500/20 text-orange-400",
      efficiency: "bg-green-500/20 text-green-400",
      maintenance: "bg-pink-500/20 text-pink-400",
    }
    return colors[category]
  }

  if (alerts.length === 0) {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-green-500" size={24} />
          <div>
            <h3 className="font-semibold">All Systems Operational</h3>
            <p className="text-sm text-muted-foreground">No active alerts detected</p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <Card key={alert.id} className={`p-4 border ${getSeverityColor(alert.severity)}`}>
          <div className="flex gap-4">
            <div className="flex-shrink-0 mt-1">{getIcon(alert.severity)}</div>

            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-sm">{alert.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${getCategoryBadge(alert.category)}`}>
                      {alert.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                  <div className="bg-background/50 rounded p-3 border border-border">
                    <p className="text-xs font-semibold text-foreground mb-1">Recommendation:</p>
                    <p className="text-xs text-muted-foreground">{alert.recommendation}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onResolve(alert.id)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X size={16} />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
