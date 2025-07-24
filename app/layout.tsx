import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sri Gorantla Venkanna Oriental College",
  description: "Premier educational institution established in 1971, promoting Telugu and Sanskrit classical languages",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <Navigation />
        {/* Adjusted padding-top to account for fixed header (h-20/24/32) + fixed navigation (h-12) */}
        <main className="pt-32 sm:pt-36 md:pt-44">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
