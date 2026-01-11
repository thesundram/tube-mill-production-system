// Rule-based intelligence system for production optimization

import type { KPIRecord } from "./types"

export interface Alert {
  id: string
  severity: "info" | "warning" | "critical"
  category: "yield" | "scrap" | "speed" | "downtime" | "efficiency" | "maintenance"
  title: string
  description: string
  recommendation: string
  timestamp: string
  resolved: boolean
}

export interface Rule {
  id: string
  name: string
  condition: (data: any) => boolean
  generateAlert: (data: any) => Omit<Alert, "id" | "timestamp" | "resolved">
}

export class RulesEngine {
  private alerts: Alert[] = []

  // Rule 1: Low Yield Detection
  private lowYieldRule: Rule = {
    id: "low-yield",
    name: "Low Yield Alert",
    condition: (kpi: KPIRecord) => kpi.yield < 90,
    generateAlert: (kpi: KPIRecord) => ({
      severity: kpi.yield < 85 ? "critical" : "warning",
      category: "yield",
      title: `Low Yield Detected: ${kpi.yield}%`,
      description: `Yield dropped to ${kpi.yield}% during ${kpi.shift} shift on ${kpi.recordDate}. Target is 95%.`,
      recommendation:
        "Check coil quality, mill alignment, and temperature settings. Review operator technique and raw material batch.",
    }),
  }

  // Rule 2: High Scrap Rate
  private highScrapRule: Rule = {
    id: "high-scrap",
    name: "High Scrap Rate Alert",
    condition: (kpi: KPIRecord) => kpi.scrapRate > 10,
    generateAlert: (kpi: KPIRecord) => ({
      severity: kpi.scrapRate > 15 ? "critical" : "warning",
      category: "scrap",
      title: `Elevated Scrap Rate: ${kpi.scrapRate}%`,
      description: `Scrap rate reached ${kpi.scrapRate}% during ${kpi.shift} shift. Investigate root cause immediately.`,
      recommendation:
        "Inspect die condition, check material specifications, review cutting parameters, and examine coil surface quality.",
    }),
  }

  // Rule 3: Speed Variation
  private speedVariationRule: Rule = {
    id: "speed-variation",
    name: "Speed Deviation Alert",
    condition: (kpi: KPIRecord) => {
      const speedDeviation = Math.abs(kpi.actualSpeed - kpi.targetSpeed)
      const deviationPercent = (speedDeviation / kpi.targetSpeed) * 100
      return deviationPercent > 15
    },
    generateAlert: (kpi: KPIRecord) => {
      const deviation = Math.abs(kpi.actualSpeed - kpi.targetSpeed)
      const deviationPercent = (deviation / kpi.targetSpeed) * 100
      return {
        severity: deviationPercent > 25 ? "critical" : "warning",
        category: "speed",
        title: `Speed Deviation: ${kpi.actualSpeed} vs ${kpi.targetSpeed} RPM`,
        description: `Mill operating at ${deviationPercent.toFixed(1)}% deviation from target speed.`,
        recommendation:
          "Check motor performance, verify VFD settings, inspect mechanical components for wear, and calibrate speed sensors.",
      }
    },
  }

  // Rule 4: Excessive Downtime
  private downtimeRule: Rule = {
    id: "excessive-downtime",
    name: "Excessive Downtime Alert",
    condition: (kpi: KPIRecord) => kpi.downtime > 60,
    generateAlert: (kpi: KPIRecord) => ({
      severity: kpi.downtime > 120 ? "critical" : "warning",
      category: "downtime",
      title: `High Downtime: ${kpi.downtime} minutes`,
      description: `Shift experienced ${kpi.downtime} minutes of downtime, reducing utilization.`,
      recommendation:
        "Review downtime logs for root causes. Schedule preventive maintenance if mechanical issues detected.",
    }),
  }

  // Rule 5: Low Efficiency
  private lowEfficiencyRule: Rule = {
    id: "low-efficiency",
    name: "Low Overall Efficiency Alert",
    condition: (kpi: KPIRecord) => kpi.efficiency < 80,
    generateAlert: (kpi: KPIRecord) => ({
      severity: kpi.efficiency < 70 ? "critical" : "warning",
      category: "efficiency",
      title: `Low Efficiency: ${kpi.efficiency}%`,
      description: `Overall mill efficiency at ${kpi.efficiency}%, below 85% target.`,
      recommendation: "Combine yield and speed optimization. Address both scrap and speed deviation issues.",
    }),
  }

  // Rule 6: Consecutive Poor Performance
  private consecutivePoorPerformanceRule: Rule = {
    id: "consecutive-poor",
    name: "Consecutive Poor Performance Alert",
    condition: (kpis: KPIRecord[]) => {
      if (kpis.length < 2) return false
      const recent = kpis.slice(-2)
      return recent.every((k) => k.yield < 85 && k.efficiency < 75)
    },
    generateAlert: (kpis: KPIRecord[]) => ({
      severity: "critical",
      category: "yield",
      title: "Consecutive Poor Performance Detected",
      description: `Last 2 shifts show sustained low yield and efficiency. Immediate intervention required.`,
      recommendation:
        "Conduct full machine audit. Test coil quality batch. Review operator logs. Check maintenance records.",
    }),
  }

  evaluateShiftKPI(kpi: KPIRecord): Alert[] {
    const newAlerts: Alert[] = []

    // Check individual KPI rules
    if (this.lowYieldRule.condition(kpi)) {
      newAlerts.push({
        id: `${kpi.id}-yield`,
        ...this.lowYieldRule.generateAlert(kpi),
        timestamp: new Date().toISOString(),
        resolved: false,
      })
    }

    if (this.highScrapRule.condition(kpi)) {
      newAlerts.push({
        id: `${kpi.id}-scrap`,
        ...this.highScrapRule.generateAlert(kpi),
        timestamp: new Date().toISOString(),
        resolved: false,
      })
    }

    if (this.speedVariationRule.condition(kpi)) {
      newAlerts.push({
        id: `${kpi.id}-speed`,
        ...this.speedVariationRule.generateAlert(kpi),
        timestamp: new Date().toISOString(),
        resolved: false,
      })
    }

    if (this.downtimeRule.condition(kpi)) {
      newAlerts.push({
        id: `${kpi.id}-downtime`,
        ...this.downtimeRule.generateAlert(kpi),
        timestamp: new Date().toISOString(),
        resolved: false,
      })
    }

    if (this.lowEfficiencyRule.condition(kpi)) {
      newAlerts.push({
        id: `${kpi.id}-efficiency`,
        ...this.lowEfficiencyRule.generateAlert(kpi),
        timestamp: new Date().toISOString(),
        resolved: false,
      })
    }

    this.alerts.push(...newAlerts)
    return newAlerts
  }

  evaluateConsecutivePerformance(kpis: KPIRecord[]): Alert[] {
    const newAlerts: Alert[] = []

    if (this.consecutivePoorPerformanceRule.condition(kpis)) {
      newAlerts.push({
        id: `consecutive-${Date.now()}`,
        ...this.consecutivePoorPerformanceRule.generateAlert(kpis),
        timestamp: new Date().toISOString(),
        resolved: false,
      })
    }

    this.alerts.push(...newAlerts)
    return newAlerts
  }

  getAlerts(): Alert[] {
    return this.alerts.filter((a) => !a.resolved)
  }

  resolveAlert(alertId: string): void {
    const alert = this.alerts.find((a) => a.id === alertId)
    if (alert) {
      alert.resolved = true
    }
  }

  getAlertsByCategory(category: Alert["category"]): Alert[] {
    return this.alerts.filter((a) => a.category === category && !a.resolved)
  }

  getSeveritySummary() {
    const alerts = this.getAlerts()
    return {
      critical: alerts.filter((a) => a.severity === "critical").length,
      warning: alerts.filter((a) => a.severity === "warning").length,
      info: alerts.filter((a) => a.severity === "info").length,
      total: alerts.length,
    }
  }

  // Optimization recommendations
  getSpeedRecommendation(currentSpeed: number, targetSpeed: number): string {
    const deviation = ((currentSpeed - targetSpeed) / targetSpeed) * 100
    if (deviation > 10) return "Reduce speed to match target specification"
    if (deviation < -10) return "Increase speed for better throughput"
    return "Speed within acceptable range"
  }

  getQualityRecommendation(yield_: number, scrapRate: number): string {
    if (yield_ < 85) return "Critical: Investigate material quality and process parameters"
    if (yield_ < 90) return "Review die condition and cutting parameters"
    if (scrapRate > 10) return "High scrap: Check material batch and equipment calibration"
    return "Quality metrics optimal"
  }

  predictDowntimeRisk(recentDowntime: number[], threshold = 60): string {
    if (recentDowntime.length === 0) return "Insufficient data for prediction"
    const avgDowntime = recentDowntime.reduce((a, b) => a + b, 0) / recentDowntime.length
    if (avgDowntime > threshold) return "High: Schedule preventive maintenance soon"
    if (avgDowntime > threshold * 0.7) return "Medium: Monitor equipment closely"
    return "Low: Maintenance schedule adequate"
  }
}
