"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

const headlineWords = ["Innovation", "at", "the", "Nexus", "of"]
const gradientWords = ["Robotics,", "Biotech", "&", "AI"]

export default function HeroSection() {
  const hasSeenIntro =
    typeof window !== "undefined" &&
    sessionStorage.getItem("hasSeenIntro") === "true"

  // ⏱️ Delay control
  const baseDelay = hasSeenIntro ? 0 : 7

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-20 text-center">
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(0,194,255,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[900px]">
        {/* Headline */}
        <h1 className="mb-6 text-5xl font-black leading-[1.1] tracking-tight md:text-7xl lg:text-[88px]">
          <span className="block">
            {headlineWords.map((word, i) => (
              <motion.span
                key={i}
                className="mr-3 inline-block md:mr-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: baseDelay + i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ color: "var(--text-primary)" }}
              >
                {word}
              </motion.span>
            ))}
          </span>

          <span className="block">
            {gradientWords.map((word, i) => (
              <motion.span
                key={i}
                className="gradient-text mr-3 inline-block md:mr-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: baseDelay + 0.4 + i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Sub-headline */}
        <motion.p
          className="mx-auto mb-10 max-w-[600px] text-base leading-relaxed md:text-lg"
          style={{ color: "var(--text-secondary)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: baseDelay + 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          Where artificial intelligence meets biological precision and
          mechanical mastery. We build the systems that define tomorrow.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: baseDelay + 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <Link href="/portfolio" className="btn-primary text-sm md:text-base">
            Our Innovations
          </Link>
          <Link href="/contact" className="btn-ghost text-sm md:text-base">
            Book Appointment
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: baseDelay + 1.5,
          duration: 1,
        }}
      >
        <span
          className="text-[10px] font-medium uppercase tracking-[3px]"
          style={{ color: "var(--text-muted)" }}
        >
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} style={{ color: "var(--text-muted)" }} />
        </motion.div>
      </motion.div>
    </section>
  )
}