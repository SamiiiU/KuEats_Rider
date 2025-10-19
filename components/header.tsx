"use client"

import { useRider } from "@/context/rider-context"
import { useToast } from "@/context/toast-context"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const { riderName, logout } = useRider()
  const { addToast } = useToast()

  const handleLogout = () => {
    logout()
    addToast("Logged out successfully", "success")
  }

  return (
    <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">KuEats</h1>
          <p className="text-sm opacity-90">Welcome, {riderName}</p>
        </div>
        <Button
          onClick={handleLogout}
          variant="ghost"
          size="sm"
          className="text-primary-foreground hover:bg-primary-foreground/20"
          title="Logout"
        >
          <LogOut size={20} />
        </Button>
      </div>
    </header>
  )
}
