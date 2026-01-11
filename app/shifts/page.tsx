"use client"

import type React from "react"

import { useState } from "react"
import { useTubeMill } from "@/lib/hooks/use-tube-mill"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"

export default function ShiftLogsPage() {
  const { isLoaded, orders, shifts, addShiftLog, coils } = useTubeMill()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    productionOrderId: orders[0]?.id || "",
    coilId: "",
    shift: "morning" as const,
    shiftDate: new Date().toISOString().split("T")[0],
    startTime: "06:00",
    endTime: "14:00",
    operatorName: "",
    actualSpeed: "",
    piecesProduced: "",
    scrapCount: "",
    downtime: "",
    notes: "",
  })

  if (!isLoaded) return <div className="p-8">Loading...</div>

  const selectedOrder = orders.find((o) => o.id === formData.productionOrderId)
  const availableCoils = selectedOrder ? coils.filter((c) => c.id === selectedOrder.coilId) : []

  const handleOrderChange = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId)
    setFormData({
      ...formData,
      productionOrderId: orderId,
      coilId: order?.coilId || "",
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addShiftLog({
      ...formData,
      actualSpeed: formData.actualSpeed ? Number.parseFloat(formData.actualSpeed) : 0,
      piecesProduced: formData.piecesProduced ? Number.parseInt(formData.piecesProduced) : 0,
      scrapCount: formData.scrapCount ? Number.parseInt(formData.scrapCount) : 0,
      downtime: formData.downtime ? Number.parseInt(formData.downtime) : 0,
      downtimeReason: "",
    })
    setFormData({
      ...formData,
      piecesProduced: "",
      scrapCount: "",
      actualSpeed: "",
      downtime: "",
      operatorName: "",
      notes: "",
      coilId: "",
    })
    setShowForm(false)
  }

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Shift Logs</h1>
          <p className="text-muted-foreground mt-2">Record production data and track KPIs</p>
        </div>

        <div className="flex justify-end">
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            <Plus size={20} /> Add Shift Log
          </Button>
        </div>

        {showForm && (
          <Card className="p-6 max-w-4xl space-y-6">
            <h2 className="text-xl font-bold">New Shift Log</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <Label>Production Order</Label>
                  <select
                    value={formData.productionOrderId}
                    onChange={(e) => handleOrderChange(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-lg"
                    required
                  >
                    <option value="">Select Order</option>
                    {orders.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.orderNumber}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label>Shift</Label>
                  <select
                    value={formData.shift}
                    onChange={(e) => setFormData({ ...formData, shift: e.target.value as any })}
                    className="w-full px-3 py-2 border border-input rounded-lg"
                  >
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="night">Night</option>
                  </select>
                </div>

                <div>
                  <Label>Shift Date</Label>
                  <Input
                    type="date"
                    value={formData.shiftDate}
                    onChange={(e) => setFormData({ ...formData, shiftDate: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label>Operator Name</Label>
                  <Input
                    value={formData.operatorName}
                    onChange={(e) => setFormData({ ...formData, operatorName: e.target.value })}
                    placeholder="Enter operator name"
                  />
                </div>

                <div>
                  <Label>Coil No</Label>
                  <Input
                    value={formData.coilId}
                    onChange={(e) => setFormData({ ...formData, coilId: e.target.value })}
                    placeholder="Enter coil number"
                    required
                  />
                </div>

                <div>
                  <Label>Pieces Produced</Label>
                  <Input
                    type="number"
                    value={formData.piecesProduced}
                    onChange={(e) => setFormData({ ...formData, piecesProduced: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label>Scrap Count</Label>
                  <Input
                    type="number"
                    value={formData.scrapCount}
                    onChange={(e) => setFormData({ ...formData, scrapCount: e.target.value })}
                  />
                </div>

                <div>
                  <Label>Actual Speed (RPM)</Label>
                  <Input
                    type="number"
                    value={formData.actualSpeed}
                    onChange={(e) => setFormData({ ...formData, actualSpeed: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label>Downtime (minutes)</Label>
                  <Input
                    type="number"
                    value={formData.downtime}
                    onChange={(e) => setFormData({ ...formData, downtime: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label>Notes</Label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Add any notes about this shift..."
                  className="w-full px-3 py-2 border border-input rounded-lg"
                  rows={3}
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="bg-primary">
                  Save Shift Log
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {shifts.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No shift logs recorded yet.</p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {shifts
              .slice()
              .reverse()
              .map((shift) => {
                const order = orders.find((o) => o.id === shift.productionOrderId)
                const coil = coils.find((c) => c.id === shift.coilId)
                return (
                  <Card key={shift.id} className="p-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Shift Info</p>
                        <p className="font-semibold capitalize">
                          {shift.shift} - {shift.shiftDate}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">Operator: {shift.operatorName}</p>
                        <p className="text-sm text-muted-foreground mt-1">Coil: {coil?.coilNumber || "N/A"}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-xs text-muted-foreground">Produced</p>
                          <p className="font-bold text-lg text-primary">{shift.piecesProduced}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Scrap</p>
                          <p className="font-bold text-lg text-red-500">{shift.scrapCount}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Speed</p>
                          <p className="font-bold">{shift.actualSpeed} RPM</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Downtime</p>
                          <p className="font-bold">{shift.downtime} min</p>
                        </div>
                      </div>
                    </div>
                    {shift.notes && (
                      <p className="text-sm text-muted-foreground mt-3 border-t border-border pt-3">{shift.notes}</p>
                    )}
                  </Card>
                )
              })}
          </div>
        )}
      </div>
    </main>
  )
}
