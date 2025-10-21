"use client"

import { useState } from "react"
import { useRider } from "@/context/rider-context"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import AvailabilityToggle from "@/components/availability-toggle"
import OrderTabs from "@/components/order-tabs"
import OrderDetailsModal from "@/components/order-details-modal"
import Navigation from "@/components/navigation"

export default function DashboardPage() {
  const [currentPage, setCurrentPage] = useState<"dashboard" | "history" | "profile">("dashboard")
  const { isAvailable } = useRider()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 overflow-y-auto pb-20">
        {currentPage === "dashboard" && (
          <div className="p-4 space-y-4">
            <AvailabilityToggle />
            {isAvailable && <OrderTabs />}
            {!isAvailable && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Toggle availability to see orders</p>
              </div>
            )}
          </div>
        )}

        {currentPage === "history" && (
          <div className="p-4">
            <HistoryPage />
          </div>
        )}

        {currentPage === "profile" && (
          <div className="p-4">
            <ProfilePage />
          </div>
        )}
      </main>

      <OrderDetailsModal />
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
    </div>
  )
}

function HistoryPage() {
  const { completedOrders } = useRider()

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Delivery History</h2>
      {completedOrders.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No completed deliveries yet</p>
      ) : (
        <div className="space-y-3">
          {completedOrders.map((order) => (
            <div key={order.id} className="bg-card p-4 rounded-lg border">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold">{order.restaurantName}</p>
                  <p className="text-sm text-muted-foreground">{order.customerName}</p>
                </div>
                <p className="font-bold text-primary">PKR {order.totalAmount}</p>
              </div>
              <p className="text-xs text-muted-foreground">{order.deliveredAt?.toLocaleTimeString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ProfilePage() {
  const { riderName, riderUsername, earnings, completedDeliveries, logout } = useRider()

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Profile</h2>

      <div className="bg-card p-6 rounded-lg border space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">Username</p>
          <p className="text-xl font-semibold">{riderUsername}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Full Name</p>
          <p className="text-xl font-semibold">{riderName}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-background p-4 rounded">
            <p className="text-sm text-muted-foreground">Total Earnings</p>
            <p className="text-2xl font-bold text-primary">PKR {earnings.toFixed(2)}</p>
          </div>
          <div className="bg-background p-4 rounded">
            <p className="text-sm text-muted-foreground">Deliveries</p>
            <p className="text-2xl font-bold text-primary">{completedDeliveries}</p>
          </div>
        </div>
      </div>

      <Button onClick={logout} variant="outline" className="w-full bg-transparent">
        Logout
      </Button>
    </div>
  )
}
