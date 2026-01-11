"use client"

import { useState } from "react"
import { RulesEngine, type Alert } from "@/lib/rules-engine"
import type { KPIRecord } from "@/lib/types"

export function useRulesEngine() {
  const [rulesEngine] = useState(() => new RulesEngine())
  const [alerts, setAlerts] = useState<Alert[]>([])

  const evaluateKPI = (kpi: KPIRecord, allKpis: KPIRecord[]) => {
    const newAlerts = rulesEngine.evaluateShiftKPI(kpi)
    const consecutiveAlerts = rulesEngine.evaluateConsecutivePerformance(allKpis)
    setAlerts(rulesEngine.getAlerts())
    return [...newAlerts, ...consecutiveAlerts]
  }

  const resolveAlert = (alertId: string) => {
    rulesEngine.resolveAlert(alertId)
    setAlerts(rulesEngine.getAlerts())
  }

  const getAlerts = () => rulesEngine.getAlerts()

  const getSummary = () => rulesEngine.getSeveritySummary()

  return {
    rulesEngine,
    alerts,
    evaluateKPI,
    resolveAlert,
    getAlerts,
    getSummary,
  }
}
