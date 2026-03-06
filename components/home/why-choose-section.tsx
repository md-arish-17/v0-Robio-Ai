"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { Rocket, Brain, Layers, Zap } from "lucide-react"
import GlassCard from "@/components/glass-card"
import AnimatedCounter from "@/components/animated-counter"

const stats = [
  { target: 5, suffix: "+", label: "Projects Launched & Live" },
  { target: 5, suffix: "", label: "Domains — AIML, Digital Marketing & SEO, Web & App Development, Biotech, Robotics" },
  { target: 2, suffix: "+", label: "Years of Deep-Tech Innovation" },
]

const values = [
  {
    icon: Rocket,
    title: "Cutting-Edge Innovation",
    desc: "We operate at the frontier of technology, turning bleeding-edge research into real-world products that push boundaries.",
  },
  {
    icon: Brain,
    title: "AI-First Architecture",
    desc: "Every system we build is designed with intelligence at its core — learning, adapting, and evolving autonomously.",
  },
  {
    icon: Layers,
    title: "Cross-Domain Expertise",
    desc: "From biology to robotics to software — we unify disciplines that rarely intersect, creating solutions others cannot.",
  },
  {
    icon: Zap,
    title: "Startup Agility",
    desc: "We move fast, iterate faster, and ship products that matter. No bureaucracy, pure innovation velocity.",
  },
]

export default function WhyChooseSection() {
  const containerRef = useRef(null)
  
  // Overall Section Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Smoothness for "Evolutionary" feel
  const progress = scrollYProgress

  // Evolution Transforms
  const contentOpacity = useTransform(progress, [0.1, 0.3], [0, 1])
  const contentScale = useTransform(progress, [0.1, 0.4], [0.98, 1])
  const gridOpacity = useTransform(progress, [0.2, 0.5], [0, 0.1])

  return (
    <section 
      ref={containerRef} 
      className="section-padding relative overflow-hidden"
    >
      {/* Background Evolution Stage: Robotic Grid Emergence */}
      <motion.div 
        style={{ opacity: gridOpacity }}
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#00c2ff10_1px,transparent_1px),linear-gradient(to_bottom,#00c2ff10_1px,transparent_1px)] bg-[size:60px_60px]"
      />

      <motion.div 
        style={{ opacity: contentOpacity, scale: contentScale }}
        className="mx-auto max-w-[1280px]"
      >
        {/* Header - Slow Build */}
        <div className="mb-16 text-center">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[3px]"
            style={{ color: "#00c2ff" }}
          >
            Why Choose Us
          </p>
          <h2
            className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl"
            style={{ color: "var(--text-primary)" }}
          >
            Why Choose <span className="gradient-text">RoBio AI</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-[500px] text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Where science and engineering meets intelligence.
          </p>
        </div>

        {/* Stats - Neural Connection Style */}
        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          {stats.map((stat, i) => (
            <EvolutionaryCard key={i} index={i} progress={progress}>
              <GlassCard className="text-center h-full">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                />
                <p
                  className="mt-2 text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {stat.label}
                </p>
              </GlassCard>
            </EvolutionaryCard>
          ))}
        </div>

        {/* Value Cards - Robotic Precision Style */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {values.map((val, i) => (
            <EvolutionaryCard key={i} index={i + 3} progress={progress}>
              <GlassCard className="flex items-start gap-5 h-full">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-700"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(0,194,255,0.1), rgba(0,255,157,0.1))",
                    border: "1px solid rgba(0,194,255,0.2)",
                  }}
                >
                  <val.icon size={24} style={{ color: "#00c2ff" }} />
                </div>
                <div>
                  <h3
                    className="text-base font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {val.title}
                  </h3>
                  <p
                    className="mt-1 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {val.desc}
                  </p>
                </div>
              </GlassCard>
            </EvolutionaryCard>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

// Wrapper for Individual Elements to "Evolve"
function EvolutionaryCard({ children, index, progress }: any) {
  // Har card thoda late "assemble" hoga (Staggered effect without sliding)
  const start = 0.15 + index * 0.06
  const end = start + 0.18

  const opacity = useTransform(progress, [start, end], [0, 1])
  const scale = useTransform(progress, [start, end], [0.97, 1])
  
  return (
    <motion.div style={{ opacity, scale }} className="h-full">
      {children}
    </motion.div>
  )
}