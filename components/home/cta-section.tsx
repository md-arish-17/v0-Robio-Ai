"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"

export default function CTASection() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0.15, 0.4], [0, 1])
  const scale = useTransform(scrollYProgress, [0.15, 0.4], [0.96, 1])
  const glowIntensity = useTransform(scrollYProgress, [0.25, 0.45], [0, 0.12])

  return (
    <section ref={containerRef} className="section-padding">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          style={{
            opacity,
            scale,
            willChange: "transform, opacity",
            background: "var(--glass-bg)",
            backdropFilter: "blur(20px)",
            border: "1px solid transparent",
            backgroundImage:
              "linear-gradient(var(--glass-bg), var(--glass-bg)), linear-gradient(135deg, rgba(0,194,255,0.3), rgba(0,255,157,0.3))",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
            boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
          }}
          className="relative overflow-hidden rounded-3xl px-8 py-20 text-center md:px-16"
        >
          {/* Subtle Energy Glow */}
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: glowIntensity,
              background:
                "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(0,194,255,0.45), transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <h2
              className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl"
              style={{ color: "var(--text-primary)" }}
            >
              Ready to Build Something{" "}
              <span className="gradient-text">Extraordinary?</span>
            </h2>

            <p
              className="mx-auto mt-5 max-w-[500px] text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Schedule a consultation and let&apos;s define the future together.
            </p>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Link
                href="/contact"
                className="btn-primary text-base transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,194,255,0.4)]"
              >
                Book Appointment
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}