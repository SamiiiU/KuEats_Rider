"use client"

import { useRider } from "@/context/rider-context"

interface NavigationProps {
  currentPage: "dashboard" | "history" | "profile"
  onPageChange: (page: "dashboard" | "history" | "profile") => void
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const { logout } = useRider()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
      <div className="max-w-4xl mx-auto flex gap-2">
        <button
          onClick={() => onPageChange("dashboard")}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
            currentPage === "dashboard"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => onPageChange("history")}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
            currentPage === "history"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          History
        </button>
        <button
          onClick={() => onPageChange("profile")}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
            currentPage === "profile"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          Profile
        </button>
      </div>
    </nav>
  )
}
