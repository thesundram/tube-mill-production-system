"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import type { ProductionOrder, Product, Mill } from "@/lib/types"

interface ProductionOrderFormProps {
  products: Product[]
  mills: Mill[]
  onSubmit: (order: Omit<ProductionOrder, "id" | "createdAt">) => void
  onCancel: () => void
}

export function ProductionOrderForm({ products, mills, onSubmit, onCancel }: ProductionOrderFormProps) {
  const [formData, setFormData] = useState({
    orderNumber: `ORD-${Date.now()}`,
    productId: products[0]?.id || "",
    coilId: "",
    millId: mills[0]?.id || "",
    quantity: 1000,
    targetSpeed: 100,
    startDate: new Date().toISOString().split("T")[0],
    priority: "medium" as const,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      endDate: undefined,
      status: "pending",
    })
  }

  return (
    <Card className="p-6 max-w-2xl">
      <h2 className="text-xl font-bold mb-6">Create Production Order</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="orderNumber">Order Number</Label>
            <Input id="orderNumber" value={formData.orderNumber} readOnly className="bg-muted" />
          </div>

          <div>
            <Label htmlFor="priority">Priority</Label>
            <select
              id="priority"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
              className="w-full px-3 py-2 border border-input rounded-lg"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div>
            <Label htmlFor="productId">Product</Label>
            <select
              id="productId"
              value={formData.productId}
              onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
              className="w-full px-3 py-2 border border-input rounded-lg"
              required
            >
              <option value="">Select Product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="millId">Mill</Label>
            <select
              id="millId"
              value={formData.millId}
              onChange={(e) => setFormData({ ...formData, millId: e.target.value })}
              className="w-full px-3 py-2 border border-input rounded-lg"
              required
            >
              <option value="">Select Mill</option>
              {mills.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="quantity">Quantity (pieces)</Label>
            <Input
              id="quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: Number.parseInt(e.target.value) })}
              required
            />
          </div>

          <div>
            <Label htmlFor="targetSpeed">Target Speed (RPM)</Label>
            <Input
              id="targetSpeed"
              type="number"
              value={formData.targetSpeed}
              onChange={(e) => setFormData({ ...formData, targetSpeed: Number.parseFloat(e.target.value) })}
              required
            />
          </div>

          <div>
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" className="bg-primary hover:bg-primary/90">
            Create Order
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}
