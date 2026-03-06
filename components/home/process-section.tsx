"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { Search, PenTool, Code2, Rocket } from "lucide-react"
import GlassCard from "../glass-card"

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discover & Research",
    desc: "We deep-dive into your domain, identify challenges, and uncover opportunities through rigorous research and analysis.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design & Prototype",
    desc: "We craft elegant solutions through rapid prototyping, iterative design, and continuous validation with stakeholders.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Build & Integrate",
    desc: "Our engineering team brings designs to life with production-grade code, robust architecture, and seamless integrations.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Deploy & Optimize",
    desc: "We launch with confidence, then continuously monitor, measure, and optimize for peak performance and impact.",
  },
]

export default function ProcessSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const progress = scrollYProgress

  // Evolution transforms for header
  const headerOpacity = useTransform(progress, [0.05, 0.15], [0, 1])
  
  // Progress of the timeline line drawing
  const lineDraw = useTransform(progress, [0.15, 0.55], ["0%", "100%"])

  return (
    <section ref={containerRef} className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-[1280px]">
        
        {/* Header Evolution */}
        <motion.div style={{ opacity: headerOpacity }} className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px]" style={{ color: "#00c2ff" }}>
            Our Process
          </p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
            How We <span className="gradient-text">Work</span>
          </h2>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Background Base Line */}
            <div className="absolute left-0 right-0 top-[39px] h-[2px] bg-white/5" />
            
            {/* Animated Evolution Line (Stage 2: Neural) */}
            <motion.div
              className="absolute left-0 top-[39px] h-[2px] z-10"
              style={{
                width: lineDraw,
                background: "linear-gradient(90deg, #00c2ff, #00ff9d)",
                boxShadow: "0 0 10px rgba(0,194,255,0.5)",
              }}
            />

            <div className="grid grid-cols-4 gap-6">
              {steps.map((s, i) => (
                <ProcessStep key={i} step={s} index={i} progress={progress} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="relative pl-8 md:hidden">
          <div className="absolute bottom-0 left-3 top-0 w-[2px] bg-white/5" />
          <motion.div
            className="absolute left-3 top-0 w-[2px] z-10"
            style={{
              height: lineDraw,
              background: "linear-gradient(to bottom, #00c2ff, #00ff9d)",
            }}
          />
          {steps.map((s, i) => (
            <ProcessStep key={i} step={s} index={i} progress={progress} isMobile />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessStep({ step, index, progress, isMobile }: any) {
  // Logic: Step becomes active as line passes through it
  const start = 0.15 + (index * 0.12)
  const end = start + 0.1
  
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  const scale = useTransform(progress, [start, end], [0.95, 1])
  const glow = useTransform(progress, [start, end], ["blur(10px)", "blur(0px)"])

  return (
    
    <motion.div
      style={{ opacity, scale, filter: glow }}
      className={`relative ${isMobile ? "mb-10" : "pt-20"}`}
    >
      {/* Node dot with evolution state */}
      <div
        className={`absolute  rounded-full z-20 ${isMobile ? "-left-[22px] top-1 h-4 w-4" : "left-1/2 top-7 h-6 w-6 -translate-x-1/2"}`}
        style={{
          background: "var(--bg-deep)",
          border: "2px solid #00c2ff",
          boxShadow: "0 0 12px rgba(0,194,255,0.4)",
        }}
      ></div>

      <GlassCard>
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
          style={{
            background: "linear-gradient(135deg, rgba(0,194,255,0.1), rgba(0,255,157,0.1))",
            border: "1px solid rgba(0,194,255,0.2)",
          }}
        >
          <step.icon size={22} style={{ color: "#00c2ff" }} />
        </div>
        
        <span className="text-xs font-bold uppercase tracking-[2px]" style={{ color: "#00ff9d" }}>
          Step {step.step}
        </span>
        <h3 className="mt-2 text-base font-bold" style={{ color: "var(--text-primary)" }}>
          {step.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {step.desc}
        </p>
      </GlassCard>
    </motion.div>
  )
}