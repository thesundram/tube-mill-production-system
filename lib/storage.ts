// Local storage management for the Tube Mill system

import type { Product, Coil, Mill, ProductionOrder, ShiftLog, InventoryBalance, KPIRecord } from "./types"
import {
  MOCK_PRODUCTS,
  MOCK_COILS,
  MOCK_MILLS,
  MOCK_PRODUCTION_ORDERS,
  MOCK_SHIFT_LOGS,
  MOCK_INVENTORY,
  MOCK_KPIS,
} from "./mock-data"

const STORAGE_KEYS = {
  products: "tmps_products",
  coils: "tmps_coils",
  mills: "tmps_mills",
  orders: "tmps_orders",
  shifts: "tmps_shifts",
  inventory: "tmps_inventory",
  kpis: "tmps_kpis",
  initialized: "tmps_initialized",
}

function getFromStorage<T>(key: string): T[] {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveToStorage<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    console.error("Failed to save to storage")
  }
}

function migrateKPIData(): void {
  if (typeof window === "undefined") return

  const kpis = getFromStorage<KPIRecord>(STORAGE_KEYS.kpis)
  const shifts = getFromStorage<ShiftLog>(STORAGE_KEYS.shifts)

  let needsUpdate = false
  const migratedKpis = kpis.map((kpi) => {
    // If piecesProduced or scrapCount are missing, find the matching shift and populate them
    if (!("piecesProduced" in kpi) || !("scrapCount" in kpi)) {
      const matchingShift = shifts.find(
        (s) => s.productionOrderId === kpi.productionOrderId && s.shiftDate === kpi.recordDate && s.shift === kpi.shift,
      )
      if (matchingShift) {
        needsUpdate = true
        return {
          ...kpi,
          piecesProduced: matchingShift.piecesProduced || 0,
          scrapCount: matchingShift.scrapCount || 0,
        }
      }
    }
    return kpi
  })

  if (needsUpdate) {
    saveToStorage(STORAGE_KEYS.kpis, migratedKpis)
  }
}

function initializeMockData(): void {
  if (typeof window === "undefined") return

  const isInitialized = localStorage.getItem(STORAGE_KEYS.initialized)
  if (!isInitialized) {
    saveToStorage(STORAGE_KEYS.products, MOCK_PRODUCTS)
    saveToStorage(STORAGE_KEYS.coils, MOCK_COILS)
    saveToStorage(STORAGE_KEYS.mills, MOCK_MILLS)
    saveToStorage(STORAGE_KEYS.orders, MOCK_PRODUCTION_ORDERS)
    saveToStorage(STORAGE_KEYS.shifts, MOCK_SHIFT_LOGS)
    saveToStorage(STORAGE_KEYS.inventory, MOCK_INVENTORY)
    saveToStorage(STORAGE_KEYS.kpis, MOCK_KPIS)
    localStorage.setItem(STORAGE_KEYS.initialized, "true")
  } else {
    migrateKPIData()
  }
}

export const storage = {
  // Products
  getProducts: () => {
    initializeMockData()
    return getFromStorage<Product>(STORAGE_KEYS.products)
  },
  saveProducts: (data: Product[]) => saveToStorage(STORAGE_KEYS.products, data),

  // Coils
  getCoils: () => {
    initializeMockData()
    return getFromStorage<Coil>(STORAGE_KEYS.coils)
  },
  saveCoils: (data: Coil[]) => saveToStorage(STORAGE_KEYS.coils, data),

  // Mills
  getMills: () => {
    initializeMockData()
    return getFromStorage<Mill>(STORAGE_KEYS.mills)
  },
  saveMills: (data: Mill[]) => saveToStorage(STORAGE_KEYS.mills, data),

  // Production Orders
  getOrders: () => {
    initializeMockData()
    return getFromStorage<ProductionOrder>(STORAGE_KEYS.orders)
  },
  saveOrders: (data: ProductionOrder[]) => saveToStorage(STORAGE_KEYS.orders, data),

  // Shift Logs
  getShifts: () => {
    initializeMockData()
    return getFromStorage<ShiftLog>(STORAGE_KEYS.shifts)
  },
  saveShifts: (data: ShiftLog[]) => saveToStorage(STORAGE_KEYS.shifts, data),

  // Inventory
  getInventory: () => {
    initializeMockData()
    return getFromStorage<InventoryBalance>(STORAGE_KEYS.inventory)
  },
  saveInventory: (data: InventoryBalance[]) => saveToStorage(STORAGE_KEYS.inventory, data),

  // KPIs
  getKPIs: () => {
    initializeMockData()
    return getFromStorage<KPIRecord>(STORAGE_KEYS.kpis)
  },
  saveKPIs: (data: KPIRecord[]) => saveToStorage(STORAGE_KEYS.kpis, data),
}
