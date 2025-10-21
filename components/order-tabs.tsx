"use client"

import { useState } from "react"
import { useRider } from "@/context/rider-context"
import { Card } from "@/components/ui/card"
import OrderCard from "@/components/order-card"

export default function OrderTabs() {
  const [activeTab, setActiveTab] = useState<"nearby" | "in-progress">("nearby")
  const { nearbyOrders, inProgressOrders } = useRider()

  const orders = activeTab === "nearby" ? nearbyOrders : inProgressOrders

  return (
    <div className="space-y-4">
      <div className="flex gap-2 bg-muted p-1 rounded-lg">
        <button
          onClick={() => setActiveTab("nearby")}
          className={`flex-1 py-2 px-4 rounded font-medium transition-colors PKR {
            activeTab === "nearby"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Nearby Orders ({nearbyOrders.length})
        </button>
        <button
          onClick={() => setActiveTab("in-progress")}
          className={`flex-1 py-2 px-4 rounded font-medium transition-colors PKR {
            activeTab === "in-progress"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          In Progress ({inProgressOrders.length})
        </button>
      </div>

      <div className="space-y-3">
        {orders.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">
              {activeTab === "nearby" ? "No nearby orders" : "No orders in progress"}
            </p>
          </Card>
        ) : (
          orders.map((order) => <OrderCard key={order.id} order={order} tab={activeTab} />)
        )}
      </div>
    </div>
  )
}
