"use client"

import { useState } from "react"
import { useRider, VALID_CREDENTIALS } from "@/context/rider-context"
import { useToast } from "@/context/toast-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login } = useRider()
  const { addToast } = useToast()

  const handleLogin = () => {
    setError("")

    const user = VALID_CREDENTIALS.find((cred) => cred.username === username && cred.password === password)

    if (user) {
      login(user.username, user.name)
      addToast(`Welcome back, ${user.name}!`, "success")
    } else {
      setError("Invalid username or password")
      setPassword("")
      addToast("Invalid username or password", "error")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">KuEats</h1>
          <p className="text-muted-foreground">Rider App</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <Input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <Input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
              className="w-full"
            />
          </div>

          {error && <p className="text-sm text-red-500 text-center">{error}</p>}

          <Button
            onClick={handleLogin}
            disabled={!username.trim() || !password.trim()}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            size="lg"
          >
            Login
          </Button>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground space-y-2">
          <p className="font-semibold">Demo Credentials:</p>
          <p>Username: rider1, rider2, or rider3</p>
          <p>Password: password123</p>
        </div>
      </Card>
    </div>
  )
}
