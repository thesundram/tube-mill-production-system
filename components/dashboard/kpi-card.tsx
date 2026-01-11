import { Card } from "@/components/ui/card"
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react"

interface KPICardProps {
  label: string
  value: number | string
  unit?: string
  trend?: number
  target?: number
  status?: "good" | "warning" | "critical"
}

export function KPICard({ label, value, unit, trend, target, status }: KPICardProps) {
  const getStatusColor = () => {
    switch (status) {
      case "good":
        return "text-green-500"
      case "warning":
        return "text-yellow-500"
      case "critical":
        return "text-red-500"
      default:
        return "text-blue-500"
    }
  }

  return (
    <Card className="p-6 bg-card">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">{label}</p>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 ${trend > 0 ? "text-green-500" : "text-red-500"}`}>
            {trend > 0 ? <ArrowUpIcon size={16} /> : <ArrowDownIcon size={16} />}
            <span className="text-xs font-semibold">{Math.abs(trend)}%</span>
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2">
        <span className={`text-3xl font-bold ${getStatusColor()}`}>{value}</span>
        {unit && <span className="text-muted-foreground">{unit}</span>}
      </div>

      {target !== undefined && (
        <p className="text-xs text-muted-foreground mt-4">
          Target: {target} {unit}
        </p>
      )}
    </Card>
  )
}
