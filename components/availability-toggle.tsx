"use client"

import { useRider } from "@/context/rider-context"
import { useToast } from "@/context/toast-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function AvailabilityToggle() {
  const { isAvailable, toggleAvailability } = useRider()
  const { addToast } = useToast()

  const handleToggle = () => {
    toggleAvailability()
    if (!isAvailable) {
      addToast("You are now online and receiving orders", "success")
    } else {
      addToast("You are now offline", "info")
    }
  }

  return (
    <Card className="p-4 bg-gradient-to-r from-primary/5 to-transparent border-primary/20">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold">Availability Status</p>
          <p className="text-sm text-muted-foreground">
            {isAvailable ? "You are online and receiving orders" : "You are offline"}
          </p>
        </div>
        <Button
          onClick={handleToggle}
          className={`${isAvailable ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 hover:bg-gray-500"} text-white`}
        >
          {isAvailable ? "Online" : "Offline"}
        </Button>
      </div>
    </Card>
  )
}
