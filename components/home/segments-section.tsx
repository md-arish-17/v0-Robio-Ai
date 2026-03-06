"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import {
  HeartPulse,
  Factory,
  BrainCircuit,
  Rocket,
  FlaskConical,
  Cpu,
  ShoppingBag,
} from "lucide-react"

const segments = [
  { icon: HeartPulse, label: "Healthcare & Biotech" },
  { icon: Factory, label: "Manufacturing & Automation" },
  { icon: BrainCircuit, label: "AI-Powered Software" },
  { icon: Rocket, label: "Startups & Scale-ups" },
  { icon: FlaskConical, label: "Research & Development" },
  { icon: Cpu, label: "Smart Systems" },
  { icon: ShoppingBag, label: "E-Commerce & Digital Business" },
]

export default function SegmentsSection() {
  const containerRef = useRef(null)

  // Scroll Progress Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Smooth movement for "Purposeful" motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  })

  // Header Transforms (Evolution from blur to clarity)
  const headerOpacity = useTransform(smoothProgress, [0.1, 0.3], [0, 1])
  const headerScale = useTransform(smoothProgress, [0.1, 0.3], [0.95, 1])

  return (
    <section 
      ref={containerRef} 
      className="section-padding relative overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px]">
        
        {/* Header - Stays centered, evolves in place */}
        <motion.div 
          style={{ opacity: headerOpacity, scale: headerScale }}
          className="mb-16 text-center"
        >
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[3px]"
            style={{ color: "#00c2ff" }}
          >
            Industries
          </p>
          <h2
            className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl"
            style={{ color: "var(--text-primary)" }}
          >
            Segments We <span className="gradient-text">Serve</span>
          </h2>
        </motion.div>

        {/* Segments - Assembling via Scroll */}
        <div className="flex flex-wrap justify-center gap-4">
          {segments.map((seg, i) => (
            <SegmentPill 
              key={i} 
              seg={seg} 
              index={i} 
              progress={smoothProgress} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Individual Pill Component
 * Evolutionary Logic: Fade + Blur + Scale Adjustment
 */
function SegmentPill({ seg, index, progress }: any) {
  // Staggering based on scroll progress
  const start = 0.2 + (index * 0.04)
  const end = start + 0.15

  const opacity = useTransform(progress, [start, end], [0, 1])
  const blur = useTransform(progress, [start, end], ["blur(8px)", "blur(0px)"])
  const scale = useTransform(progress, [start, end], [0.9, 1])
  
  // Subtle metallic gradient transition
  const borderOpacity = useTransform(progress, [start, end], ["rgba(0,194,255,0)", "rgba(0,194,255,0.2)"])

  return (
    <motion.div
      style={{ 
        opacity, 
        filter: blur, 
        scale,
        border: `1px solid ${borderOpacity}` 
      }}
      className="group flex cursor-default items-center gap-3 rounded-full px-6 py-3 transition-all duration-500 hover:bg-[#00c2ff05] hover:shadow-[0_0_20px_rgba(0,194,255,0.1)]"
      
    >
      <seg.icon
        size={18}
        className="transition-transform duration-500 group-hover:scale-110"
        style={{ color: "#00c2ff" }}
      />
      <span
        className="text-sm font-medium transition-colors duration-300 group-hover:text-[#00c2ff]"
        style={{ color: "var(--text-primary)" }}
      >
        {seg.label}
      </span>
    </motion.div>
  )
}