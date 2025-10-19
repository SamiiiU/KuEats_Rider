import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { RiderProvider } from "@/context/rider-context"
import { ToastProvider } from "@/context/toast-context"
import ToastContainer from "@/components/toast-container"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "KuEats Rider",
  description: "Campus food delivery rider app",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ToastProvider>
          <RiderProvider>{children}</RiderProvider>
          <ToastContainer />
        </ToastProvider>
        <Analytics />
      </body>
    </html>
  )
}
