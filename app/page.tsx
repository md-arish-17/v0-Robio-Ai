"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import HeroSection from "@/components/home/hero-section"
import WhyChooseSection from "@/components/home/why-choose-section"
import ServicesSection from "@/components/home/services-section"
import SegmentsSection from "@/components/home/segments-section"
import ProcessSection from "@/components/home/process-section"
import CTASection from "@/components/home/cta-section"

const LoadingScreen = dynamic(() => import("@/components/loading-screen"), {
  ssr: false,
})

const ParticleBackground = dynamic(
  () => import("@/components/particle-background"),
  { ssr: false }
)

export default function HomePage() {
  const [shouldShowLoader, setShouldShowLoader] = useState(false)
  const [isReady, setIsReady] = useState(false)

  // 🧠 GLOBAL NEURAL SYSTEM ACTIVATION
  // (No render impact, pure side-effect)

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro")
    if (!hasSeenIntro) {
      setShouldShowLoader(true)
    }
    setIsReady(true)
  }, [])

  if (!isReady) return null

  return (
    <>
      {shouldShowLoader && (
        <LoadingScreen onFinish={() => setShouldShowLoader(false)} />
      )}

      <ParticleBackground />
      <Navbar />

      <main className="relative z-20">
        <HeroSection />
        <WhyChooseSection />
        <ServicesSection />
        <SegmentsSection />
        <ProcessSection />
        <CTASection />
      </main>

      <Footer />
    </>
  )
}