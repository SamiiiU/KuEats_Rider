"use client"

import { useRider } from "@/context/rider-context"
import { useToast } from "@/context/toast-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Order } from "@/context/rider-context"

interface OrderCardProps {
  order: Order
  tab: "nearby" | "in-progress"
}

export default function OrderCard({ order, tab }: OrderCardProps) {
  const { acceptOrder, pickupOrder, deliverOrder, selectOrder, setShowOrderModal } = useRider()
  const { addToast } = useToast()

  const handleViewDetails = () => {
    selectOrder(order)
    setShowOrderModal(true)
  }

  const handleAccept = () => {
    acceptOrder(order.id)
    addToast(`Order accepted from PKR {order.restaurantName}`, "success")
  }

  const handlePickup = () => {
    pickupOrder(order.id)
    addToast("Order picked up successfully", "success")
  }

  const handleDeliver = () => {
    deliverOrder(order.id)
    addToast(`Order delivered! Earned PKR PKR {(order.totalAmount * 0.15).toFixed(2)}`, "success")
  }

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <p className="font-semibold text-lg">{order.restaurantName}</p>
          <p className="text-sm text-muted-foreground">{order.customerName}</p>
        </div>
        <p className="font-bold text-primary text-lg">PKR {order.totalAmount}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
        <div>
          <p className="text-muted-foreground">Distance</p>
          <p className="font-medium">{order.distance} km</p>
        </div>
        <div>
          <p className="text-muted-foreground">Est. Time</p>
          <p className="font-medium">{order.estimatedTime} min</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={handleViewDetails} variant="outline" className="flex-1 bg-transparent" size="sm">
          Details
        </Button>

        {tab === "nearby" && (
          <Button
            onClick={handleAccept}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            size="sm"
          >
            Accept
          </Button>
        )}

        {tab === "in-progress" && order.status === "accepted" && (
          <Button
            onClick={handlePickup}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            size="sm"
          >
            Picked Up
          </Button>
        )}

        {tab === "in-progress" && order.status === "picked-up" && (
          <Button onClick={handleDeliver} className="flex-1 bg-green-600 hover:bg-green-700 text-white" size="sm">
            Delivered
          </Button>
        )}
      </div>
    </Card>
  )
}
