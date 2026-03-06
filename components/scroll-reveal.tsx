"use client"

"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useScroll, useTransform, MotionValue } from "framer-motion"

interface EvolutionProps {
  children: React.ReactNode
  stage: "biological" | "neural" | "robotic"
  className?: string
}

export default function EvolutionaryScroll({ children, stage, className = "" }: EvolutionProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // ✅ Dynamic Ranges: Mobile par jaldi (0.05) reveal hoga, Laptop par 0.15 par
  const revealRange = isMobile ? [0.05, 0.15, 0.85, 0.95] : [0.15, 0.35, 0.65, 0.85]
  
  const opacity = useTransform(scrollYProgress, revealRange, [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [revealRange[0], revealRange[3]], [0.98, 1])

  const blur = stage === "biological"
      ? useTransform(scrollYProgress, [0, isMobile ? 0.1 : 0.25], [6, 0])
      : undefined

  const filter = blur ? useTransform(blur, v => `blur(${v}px)`) : "none"

  return (
    <section ref={ref} className="relative w-full overflow-hidden">
      <motion.div
        className={`relative w-full ${className}`}
        style={{ opacity, scale, filter, willChange: "transform, opacity" }}
      >
        <div className="absolute inset-0 -z-10 pointer-events-none">
          {stage === "biological" && <BiologicalBackground />}
          {stage === "neural" && <NeuralBackground progress={scrollYProgress} />}
          {stage === "robotic" && <RoboticBackground progress={scrollYProgress} />}
        </div>
        <div className="relative z-10">{children}</div>
      </motion.div>
    </section>
  )
}

/* ================= BACKGROUNDS ================= */

// ✅ Runs ONLY when visible
const BiologicalBackground = () => (
  <motion.div
    className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1)_0%,transparent_70%)]"
    style={{
      borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
      willChange: "transform",
    }}
    whileInView={{
      rotate: [0, 5, 0],
      scale: [1, 1.05, 1],
    }}
    viewport={{ margin: "300px" }}
    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
  />
)

const NeuralBackground = ({
  progress,
}: {
  progress: MotionValue<number>
}) => {
  const pathLength = useTransform(progress, [0.25, 0.6], [0, 1])

  return (
    <svg
      className="w-full h-full opacity-20"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M10,50 Q25,25 50,50 T90,50"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.2"
        style={{ pathLength }}
      />
    </svg>
  )
}

const RoboticBackground = ({
  progress,
}: {
  progress: MotionValue<number>
}) => {
  const opacity = useTransform(progress, [0.55, 0.8], [0, 0.12])

  return (
    <motion.div
      style={{ opacity, willChange: "opacity" }}
      className="w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"
    />
  )
}