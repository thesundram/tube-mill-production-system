"use client"

// Custom hook for Tube Mill data management with localStorage persistence

import { useState, useEffect, useCallback } from "react"
import { storage } from "@/lib/storage"
import type { Product, Coil, Mill, ProductionOrder, ShiftLog, InventoryBalance, KPIRecord } from "@/lib/types"

export function useTubeMill() {
  const [products, setProducts] = useState<Product[]>([])
  const [coils, setCoils] = useState<Coil[]>([])
  const [mills, setMills] = useState<Mill[]>([])
  const [orders, setOrders] = useState<ProductionOrder[]>([])
  const [shifts, setShifts] = useState<ShiftLog[]>([])
  const [inventory, setInventory] = useState<InventoryBalance[]>([])
  const [kpis, setKpis] = useState<KPIRecord[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load all data from storage on mount
  useEffect(() => {
    setProducts(storage.getProducts())
    setCoils(storage.getCoils())
    setMills(storage.getMills())
    setOrders(storage.getOrders())
    setShifts(storage.getShifts())
    setInventory(storage.getInventory())
    setKpis(storage.getKPIs())
    setIsLoaded(true)
  }, [])

  // Product management
  const addProduct = useCallback(
    (product: Omit<Product, "id" | "createdAt">) => {
      const newProduct: Product = {
        ...product,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      const updated = [...products, newProduct]
      setProducts(updated)
      storage.saveProducts(updated)
      return newProduct
    },
    [products],
  )

  // Order management
  const addOrder = useCallback(
    (order: Omit<ProductionOrder, "id" | "createdAt">) => {
      const newOrder: ProductionOrder = {
        ...order,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      const updated = [...orders, newOrder]
      setOrders(updated)
      storage.saveOrders(updated)
      return newOrder
    },
    [orders],
  )

  // Shift log management
  const addShiftLog = useCallback(
    (shift: Omit<ShiftLog, "id" | "createdAt">) => {
      const newShift: ShiftLog = {
        ...shift,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      const updated = [...shifts, newShift]
      setShifts(updated)
      storage.saveShifts(updated)
      updateKPIs(newShift, orders, products)
      return newShift
    },
    [shifts, orders, products],
  )

  // Update KPI calculations
  const updateKPIs = (shift: ShiftLog, allOrders: ProductionOrder[], allProducts: Product[]) => {
    const order = allOrders.find((o) => o.id === shift.productionOrderId)
    if (!order) return

    const piecesExpected = shift.piecesProduced + shift.scrapCount
    const yield_ = piecesExpected > 0 ? (shift.piecesProduced / piecesExpected) * 100 : 0
    const scrapRate = piecesExpected > 0 ? (shift.scrapCount / piecesExpected) * 100 : 0
    const shiftHours = 8 // Standard shift
    const productionRate = shift.piecesProduced / shiftHours
    const efficiency = order.targetSpeed > 0 ? (shift.actualSpeed / order.targetSpeed) * 100 : 0

    const kpiRecord: KPIRecord = {
      id: Date.now().toString(),
      recordDate: shift.shiftDate,
      shift: shift.shift,
      productionOrderId: shift.productionOrderId,
      yield: Math.round(yield_ * 100) / 100,
      scrapRate: Math.round(scrapRate * 100) / 100,
      productionRate: Math.round(productionRate * 100) / 100,
      downtime: shift.downtime,
      targetSpeed: order.targetSpeed,
      actualSpeed: shift.actualSpeed,
      efficiency: Math.round(efficiency * 100) / 100,
      piecesProduced: shift.piecesProduced,
      scrapCount: shift.scrapCount,
    }

    const updated = [...kpis, kpiRecord]
    setKpis(updated)
    storage.saveKPIs(updated)
  }

  return {
    isLoaded,
    products,
    coils,
    mills,
    orders,
    shifts,
    inventory,
    kpis,
    addProduct,
    addOrder,
    addShiftLog,
    setProducts,
    setCoils,
    setMills,
    setOrders,
  }
}
