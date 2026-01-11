import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SidebarNav } from "@/components/sidebar-nav"
import { Footer } from "@/components/footer"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tube Mill Production System",
  description: "Manage and optimize your tube mill production with ease.",
  generator: "Uttam Innovative Solution Pvt. Ltd.",
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <div className="flex min-h-screen bg-background">
          <SidebarNav />
          <div className="flex-1 flex flex-col">
            {children}
            <div className="container mx-auto px-4 mb-4">
              <Footer />
            </div>
          </div>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
