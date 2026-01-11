"use client"

import { useState } from "react"
import { useTubeMill } from "@/lib/hooks/use-tube-mill"
import { ProductForm } from "@/components/forms/product-form"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"

export default function MasterDataPage() {
  const { isLoaded, products, mills, setProducts } = useTubeMill()
  const [showProductForm, setShowProductForm] = useState(false)

  if (!isLoaded) return <div className="p-8">Loading...</div>

  const handleAddProduct = (product: any) => {
    setProducts([...products, { ...product, id: Date.now().toString(), createdAt: new Date().toISOString() }])
    setShowProductForm(false)
  }

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Master Data Management</h1>
          <p className="text-muted-foreground mt-2">Configure products, mills, and coils</p>
        </div>

        {/* Products Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Products</h2>
            <Button onClick={() => setShowProductForm(!showProductForm)} className="gap-2">
              <Plus size={20} /> Add Product
            </Button>
          </div>

          {showProductForm && <ProductForm onSubmit={handleAddProduct} onCancel={() => setShowProductForm(false)} />}

          {products.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No products added yet. Create your first product to get started.</p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {products.map((product) => (
                <Card key={product.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-lg">{product.name}</h3>
                      <div className="grid grid-cols-3 gap-4 mt-3 text-sm text-muted-foreground">
                        <div>OD: {product.outerDiameter}mm</div>
                        <div>WT: {product.wallThickness}mm</div>
                        <div>Length: {product.length}mm</div>
                      </div>
                      <div className="mt-2 text-sm">
                        <span className="text-muted-foreground">
                          Material: {product.material} | Grade: {product.grade}
                        </span>
                      </div>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteProduct(product.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
