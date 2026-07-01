import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "./components/Header"
import Footer from "./components/Footer"
import SiteBackground from "./components/SiteBackground"
import type React from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Carl Janssen Tampus - Portfolio",
  description: "Portfolio of Carl Janssen S. Tampus - Front End Developer specializing in React, Node.js, and modern web technologies",
  generator: 'v0.dev',
  icons: {
    icon: '/profile-logo.svg',
    apple: '/profile-logo.svg',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} relative min-h-screen overflow-x-hidden bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SiteBackground />
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
