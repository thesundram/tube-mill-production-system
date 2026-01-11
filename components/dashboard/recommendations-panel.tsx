"use client"

import { Lightbulb, Zap, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { RulesEngine } from "@/lib/rules-engine"

interface RecommendationsPanelProps {
  rulesEngine: RulesEngine
  currentSpeed: number
  targetSpeed: number
  avgYield: number
  avgScrapRate: number
  recentDowntime: number[]
}

export function RecommendationsPanel({
  rulesEngine,
  currentSpeed,
  targetSpeed,
  avgYield,
  avgScrapRate,
  recentDowntime,
}: RecommendationsPanelProps) {
  const speedRec = rulesEngine.getSpeedRecommendation(currentSpeed, targetSpeed)
  const qualityRec = rulesEngine.getQualityRecommendation(avgYield, avgScrapRate)
  const maintenanceRisk = rulesEngine.predictDowntimeRisk(recentDowntime)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-4 border-l-4 border-l-blue-500">
        <div className="flex gap-3">
          <Zap className="text-blue-500 flex-shrink-0" size={20} />
          <div className="flex-1">
            <h3 className="font-semibold text-sm mb-2">Speed Optimization</h3>
            <p className="text-xs text-muted-foreground">{speedRec}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 border-l-4 border-l-green-500">
        <div className="flex gap-3">
          <TrendingUp className="text-green-500 flex-shrink-0" size={20} />
          <div className="flex-1">
            <h3 className="font-semibold text-sm mb-2">Quality Focus</h3>
            <p className="text-xs text-muted-foreground">{qualityRec}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 border-l-4 border-l-orange-500">
        <div className="flex gap-3">
          <Lightbulb className="text-orange-500 flex-shrink-0" size={20} />
          <div className="flex-1">
            <h3 className="font-semibold text-sm mb-2">Maintenance Risk</h3>
            <p className="text-xs text-muted-foreground">{maintenanceRisk}</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
