"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback, useEffect } from "react"

export interface Order {
  id: string
  restaurantName: string
  customerName: string
  pickupLocation: string
  deliveryLocation: string
  distance: number
  estimatedTime: number
  items: string[]
  totalAmount: number
  status: "pending" | "accepted" | "picked-up" | "delivered"
  createdAt: Date
  acceptedAt?: Date
  pickedUpAt?: Date
  deliveredAt?: Date
}

export interface RiderContextType {
  isLoggedIn: boolean
  riderName: string
  riderUsername: string
  isAvailable: boolean
  earnings: number
  completedDeliveries: number
  nearbyOrders: Order[]
  inProgressOrders: Order[]
  completedOrders: Order[]
  selectedOrder: Order | null
  showOrderModal: boolean
  login: (username: string, name: string) => void
  logout: () => void
  toggleAvailability: () => void
  acceptOrder: (orderId: string) => void
  pickupOrder: (orderId: string) => void
  deliverOrder: (orderId: string) => void
  selectOrder: (order: Order | null) => void
  setShowOrderModal: (show: boolean) => void
}

const RiderContext = createContext<RiderContextType | undefined>(undefined)

// Mock data generator
const generateMockOrders = (): Order[] => {
  const restaurants = ["Pizza Palace", "Burger Barn", "Sushi Station", "Taco Fiesta", "Noodle House"]
  const customers = ["John Doe", "Jane Smith", "Mike Johnson", "Sarah Williams", "Tom Brown"]
  const locations = ["North Campus", "South Campus", "East Quad", "West Hall", "Library", "Student Center"]

  return Array.from({ length: 8 }, (_, i) => ({
    id: `order-${i + 1}`,
    restaurantName: restaurants[Math.floor(Math.random() * restaurants.length)],
    customerName: customers[Math.floor(Math.random() * customers.length)],
    pickupLocation: locations[Math.floor(Math.random() * locations.length)],
    deliveryLocation: locations[Math.floor(Math.random() * locations.length)],
    distance: Math.round(Math.random() * 5 * 10) / 10,
    estimatedTime: Math.floor(Math.random() * 20) + 10,
    items: ["Item 1", "Item 2", "Item 3"],
    totalAmount: Math.floor(Math.random() * 50) + 20,
    status: "pending" as const,
    createdAt: new Date(),
  }))
}

const VALID_CREDENTIALS = [
  { username: "rider1", password: "password123", name: "Alex Johnson" },
  { username: "rider2", password: "password123", name: "Maria Garcia" },
  { username: "rider3", password: "password123", name: "James Smith" },
]

export function RiderProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [riderName, setRiderName] = useState("")
  const [riderUsername, setRiderUsername] = useState("")
  const [isAvailable, setIsAvailable] = useState(false)
  const [earnings, setEarnings] = useState(0)
  const [completedDeliveries, setCompletedDeliveries] = useState(0)
  const [nearbyOrders, setNearbyOrders] = useState<Order[]>([])
  const [inProgressOrders, setInProgressOrders] = useState<Order[]>([])
  const [completedOrders, setCompletedOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showOrderModal, setShowOrderModal] = useState(false)

  // Initialize mock orders on mount
  useEffect(() => {
    setNearbyOrders(generateMockOrders())
  }, [])

  const login = useCallback((username: string, name: string) => {
    setRiderUsername(username)
    setRiderName(name)
    setIsLoggedIn(true)
    setIsAvailable(false)
    setEarnings(0)
    setCompletedDeliveries(0)
  }, [])

  const logout = useCallback(() => {
    setIsLoggedIn(false)
    setRiderName("")
    setRiderUsername("")
    setIsAvailable(false)
    setNearbyOrders([])
    setInProgressOrders([])
    setCompletedOrders([])
    setSelectedOrder(null)
  }, [])

  const toggleAvailability = useCallback(() => {
    setIsAvailable((prev) => !prev)
  }, [])

  const acceptOrder = useCallback(
    (orderId: string) => {
      const order = nearbyOrders.find((o) => o.id === orderId)
      if (order) {
        const updatedOrder = {
          ...order,
          status: "accepted" as const,
          acceptedAt: new Date(),
        }
        setNearbyOrders((prev) => prev.filter((o) => o.id !== orderId))
        setInProgressOrders((prev) => [...prev, updatedOrder])
      }
    },
    [nearbyOrders],
  )

  const pickupOrder = useCallback(
    (orderId: string) => {
      const order = inProgressOrders.find((o) => o.id === orderId)
      if (order) {
        const updatedOrder = {
          ...order,
          status: "picked-up" as const,
          pickedUpAt: new Date(),
        }
        setInProgressOrders((prev) => prev.map((o) => (o.id === orderId ? updatedOrder : o)))
      }
    },
    [inProgressOrders],
  )

  const deliverOrder = useCallback(
    (orderId: string) => {
      const order = inProgressOrders.find((o) => o.id === orderId)
      if (order) {
        const updatedOrder = {
          ...order,
          status: "delivered" as const,
          deliveredAt: new Date(),
        }
        setInProgressOrders((prev) => prev.filter((o) => o.id !== orderId))
        setCompletedOrders((prev) => [...prev, updatedOrder])
        setEarnings((prev) => prev + order.totalAmount * 0.15) // 15% commission
        setCompletedDeliveries((prev) => prev + 1)
      }
    },
    [inProgressOrders],
  )

  const selectOrder = useCallback((order: Order | null) => {
    setSelectedOrder(order)
  }, [])

  const value: RiderContextType = {
    isLoggedIn,
    riderName,
    riderUsername,
    isAvailable,
    earnings,
    completedDeliveries,
    nearbyOrders,
    inProgressOrders,
    completedOrders,
    selectedOrder,
    showOrderModal,
    login,
    logout,
    toggleAvailability,
    acceptOrder,
    pickupOrder,
    deliverOrder,
    selectOrder,
    setShowOrderModal,
  }

  return <RiderContext.Provider value={value}>{children}</RiderContext.Provider>
}

export function useRider() {
  const context = useContext(RiderContext)
  if (!context) {
    throw new Error("useRider must be used within RiderProvider")
  }
  return context
}

export { VALID_CREDENTIALS }
