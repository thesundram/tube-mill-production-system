// Data types for the Tube Mill Production System

export interface Product {
  id: string
  name: string
  outerDiameter: number // mm
  wallThickness: number // mm
  length: number // mm
  material: string
  grade: string
  createdAt: string
}

export interface Coil {
  id: string
  coilNumber: string
  productId: string
  weight: number // kg
  heatBatchNumber: string
  supplier: string
  receivedDate: string
  status: "received" | "in-production" | "finished" | "rejected"
  createdAt: string
}

export interface Mill {
  id: string
  name: string
  modelNumber: string
  maxSpeed: number // RPM
  status: "operational" | "maintenance" | "idle"
  installationDate: string
  createdAt: string
}

export interface ProductionOrder {
  id: string
  orderNumber: string
  productId: string
  coilId: string
  millId: string
  quantity: number // pieces
  targetSpeed: number // RPM
  startDate: string
  endDate?: string
  status: "pending" | "in-progress" | "completed" | "paused"
  priority: "low" | "medium" | "high" | "urgent"
  createdAt: string
}

export interface ShiftLog {
  id: string
  productionOrderId: string
  coilId: string
  shift: "morning" | "afternoon" | "night"
  shiftDate: string
  startTime: string
  endTime: string
  operatorName: string
  actualSpeed: number // RPM
  piecesProduced: number
  scrapCount: number
  downtime: number // minutes
  downtimeReason?: string
  notes?: string
  createdAt: string
}

export interface InventoryBalance {
  id: string
  productId: string
  category: "raw-material" | "work-in-progress" | "finished-goods"
  quantity: number
  unit: string
  lastUpdated: string
}

export interface KPIRecord {
  id: string
  recordDate: string
  shift: string
  productionOrderId: string
  yield: number // %
  scrapRate: number // %
  productionRate: number // pieces/hour
  downtime: number // minutes
  targetSpeed: number
  actualSpeed: number
  efficiency: number // %
  piecesProduced: number
  scrapCount: number
}
