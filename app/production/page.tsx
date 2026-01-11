"use client"
import { useState } from "react"
import { useTubeMill } from "@/lib/hooks/use-tube-mill"
import { ProductionOrderForm } from "@/components/forms/production-order-form"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, CheckCircle, Clock, AlertCircle } from "lucide-react"

export default function ProductionOrdersPage() {
  const { isLoaded, products, mills, orders, addOrder } = useTubeMill()
  const [showForm, setShowForm] = useState(false)

  if (!isLoaded) return <div className="p-8">Loading...</div>

  const handleSubmit = (orderData: any) => {
    addOrder(orderData)
    setShowForm(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "in-progress":
        return <AlertCircle className="w-5 h-5 text-blue-600" />
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-600" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getProductName = (productId: string) => {
    return products.find((p) => p.id === productId)?.name || "Unknown"
  }

  const getMillName = (millId: string) => {
    return mills.find((m) => m.id === millId)?.name || "Unknown"
  }

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Production Orders</h1>
          <p className="text-muted-foreground mt-2">Create and manage production orders for tube mill operations</p>
        </div>

        <div className="flex justify-end">
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            <Plus size={20} /> Create Order
          </Button>
        </div>

        {showForm && (
          <ProductionOrderForm
            products={products}
            mills={mills}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        )}

        {orders.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No production orders created yet. Create one to get started.</p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {orders
              .slice()
              .reverse()
              .map((order) => (
                <Card key={order.id} className="p-6">
                  <div className="grid md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Order Number</p>
                      <p className="font-bold text-lg">{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground">Product</p>
                      <p className="font-semibold">{getProductName(order.productId)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        {getStatusIcon(order.status)}
                        <span className="text-xs font-semibold capitalize">{order.status}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground">Mill</p>
                      <p className="font-semibold">{getMillName(order.millId)}</p>
                      <p className="text-xs text-muted-foreground mt-2">Priority: {order.priority}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Quantity</p>
                        <p className="font-bold text-lg">{order.quantity}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Target Speed</p>
                        <p className="font-bold text-lg">{order.targetSpeed} RPM</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        )}
      </div>
    </main>
  )
}
