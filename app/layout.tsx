import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

import RouteLoader from "@/components/route-loader"
import Navbar from "@/components/navbar"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "RoBio AI — Innovation at the Nexus of Robotics, Biotech & AI",
  description:
    "RoBio AI is a pioneering deep-tech startup building intelligent systems at the convergence of artificial intelligence, robotics, and biotechnology.",
  openGraph: {
    title: "RoBio AI — Innovation at the Nexus of Robotics, Biotech & AI",
    description:
      "Where artificial intelligence meets biological precision and mechanical mastery. We build the systems that define tomorrow.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <RouteLoader />
        <Navbar />
        {children}
      </body>
    </html>
  )
}
