"use client"

import { useRider } from "@/context/rider-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function OrderDetailsModal() {
  const { selectedOrder, showOrderModal, setShowOrderModal } = useRider()

  if (!showOrderModal || !selectedOrder) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end z-50">
      <div className="bg-background w-full rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Order Details</h2>
          <button
            onClick={() => setShowOrderModal(false)}
            className="text-2xl text-muted-foreground hover:text-foreground"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* Restaurant Info */}
          <Card className="p-4 bg-primary/5 border-primary/20">
            <p className="text-sm text-muted-foreground mb-1">Restaurant</p>
            <p className="text-xl font-bold">{selectedOrder.restaurantName}</p>
          </Card>

          {/* Customer Info */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-3">Customer</p>
            <Card className="p-4">
              <p className="font-semibold mb-1">{selectedOrder.customerName}</p>
              <p className="text-sm text-muted-foreground">Delivery to: {selectedOrder.deliveryLocation}</p>
            </Card>
          </div>

          {/* Locations */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-3">Route</p>
            <div className="space-y-3">
              <Card className="p-4">
                <p className="text-xs text-muted-foreground mb-1">Pickup</p>
                <p className="font-medium">{selectedOrder.pickupLocation}</p>
              </Card>
              <Card className="p-4">
                <p className="text-xs text-muted-foreground mb-1">Delivery</p>
                <p className="font-medium">{selectedOrder.deliveryLocation}</p>
              </Card>
            </div>
          </div>

          {/* Items */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-3">Items</p>
            <Card className="p-4">
              <ul className="space-y-2">
                {selectedOrder.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between">
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-3">Summary</p>
            <Card className="p-4 space-y-2">
              <div className="flex justify-between">
                <span>Distance</span>
                <span className="font-medium">{selectedOrder.distance} km</span>
              </div>
              <div className="flex justify-between">
                <span>Est. Time</span>
                <span className="font-medium">{selectedOrder.estimatedTime} min</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="font-semibold">Total Amount</span>
                <span className="font-bold text-primary text-lg">PKR {selectedOrder.totalAmount}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Your Earnings (15%)</span>
                <span className="font-medium text-primary">PKR {(selectedOrder.totalAmount * 0.15).toFixed(2)}</span>
              </div>
            </Card>
          </div>

          <Button onClick={() => setShowOrderModal(false)} variant="outline" className="w-full">
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
