"use client"

import { useRider } from "@/context/rider-context"
import LoginPage from "@/components/pages/login-page"
import DashboardPage from "@/components/pages/dashboard-page"

export default function Home() {
  const { isLoggedIn } = useRider()

  return isLoggedIn ? <DashboardPage /> : <LoginPage />
}
