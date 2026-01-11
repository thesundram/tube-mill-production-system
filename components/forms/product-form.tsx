"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import type { Product } from "@/lib/types"

interface ProductFormProps {
  onSubmit: (product: Omit<Product, "id" | "createdAt">) => void
  onCancel: () => void
}

export function ProductForm({ onSubmit, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    outerDiameter: "",
    wallThickness: "",
    length: "",
    material: "Steel",
    grade: "A",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      name: formData.name,
      outerDiameter: Number.parseFloat(formData.outerDiameter as string) || 0,
      wallThickness: Number.parseFloat(formData.wallThickness as string) || 0,
      length: Number.parseFloat(formData.length as string) || 0,
      material: formData.material,
      grade: formData.grade,
    })
  }

  return (
    <Card className="p-6 max-w-2xl">
      <h2 className="text-xl font-bold mb-6">Create New Product</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Welded Tube 50x2"
              required
            />
          </div>

          <div>
            <Label htmlFor="material">Material</Label>
            <Input
              id="material"
              value={formData.material}
              onChange={(e) => setFormData({ ...formData, material: e.target.value })}
              placeholder="e.g., Carbon Steel"
            />
          </div>

          <div>
            <Label htmlFor="od">Outer Diameter (mm)</Label>
            <Input
              id="od"
              type="number"
              value={formData.outerDiameter}
              onChange={(e) => setFormData({ ...formData, outerDiameter: e.target.value })}
              placeholder="50"
              required
            />
          </div>

          <div>
            <Label htmlFor="wt">Wall Thickness (mm)</Label>
            <Input
              id="wt"
              type="number"
              value={formData.wallThickness}
              onChange={(e) => setFormData({ ...formData, wallThickness: e.target.value })}
              placeholder="2"
              required
            />
          </div>

          <div>
            <Label htmlFor="length">Length (mm)</Label>
            <Input
              id="length"
              type="number"
              value={formData.length}
              onChange={(e) => setFormData({ ...formData, length: e.target.value })}
              placeholder="6000"
              required
            />
          </div>

          <div>
            <Label htmlFor="grade">Grade</Label>
            <Input
              id="grade"
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              placeholder="A"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" className="bg-primary hover:bg-primary/90">
            Create Product
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}
