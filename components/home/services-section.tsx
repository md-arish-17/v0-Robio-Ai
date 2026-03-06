"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { Cpu, Cog, Dna, Globe, Target, Beaker } from "lucide-react"
import GlassCard from "@/components/glass-card"

const services = [
  {
    icon: Cpu,
    title: "AI Software & Intelligent Solutions",
    desc: "From custom ML models and NLP engines to full agentic platforms — we craft AI systems that think, learn, and adapt in real time.",
    tags: ["Machine Learning", "NLP", "Agentic AI"],
  },
  {
    icon: Cog,
    title: "Robotics & AI-Driven Automation",
    desc: "Precision engineering meets machine learning to create automation systems that go beyond programmed routines into genuine intelligent behavior.",
    tags: ["Automation", "Computer Vision", "IoT"],
  },
  {
    icon: Dna,
    title: "AI & Robotics-Powered Biotechnology",
    desc: "Biology enhanced by intelligence — from smart prosthetics to AI-driven biotech research tools that advance human capability.",
    tags: ["Bionics", "Biotech", "Research"],
  },
  {
    icon: Globe,
    title: "Custom Web & App Development",
    desc: "Crafting premium digital experiences with cutting-edge UI/UX, seamless performance, and unforgettable visual design.",
    tags: ["Web Apps", "UI/UX", "E-Commerce"],
  },
  {
    icon: Globe,
    title: "Digital Marketing & SEO",
    desc: "Driving measurable growth through data-driven digital marketing, intelligent SEO strategies, and high-impact campaigns engineered for visibility and conversion.",
    tags: ["SEO Optimization", "Performance Marketing", "Growth Strategy"],
  },
  {
    icon: Target,
    title: "Google Ads & Paid Media",
    desc: "Maximizing ROI through precision-targeted Google Ads campaigns, conversion-focused creatives, and data-backed optimization strategies engineered for scalable growth.",
    tags: ["Google Ads", "PPC Campaigns", "Conversion Tracking"],
  },
  {
    icon: Beaker,
    title: "R&D & Personal Project Development",
    desc: "We design and develop custom R&D and personal projects tailored to your ideas—focused on innovation, experimentation, and real-world problem solving.",
    tags: ["R&D", "Personal Projects", "Prototyping"],
  }
]

export default function ServicesSection() {
  const containerRef = useRef(null)

  // Scroll tracking for the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Motion smoothness
  const progress = scrollYProgress

  // Header specific transforms
  const headerOpacity = useTransform(progress, [0.1, 0.15], [0, 1])
  const headerBlur = useTransform(progress, [0.1, 0.15], ["blur(12px)", "blur(0px)"])

  return (
    <section 
      ref={containerRef} 
      className="section-padding relative overflow-hidden"
    >
      {/* Background Evolutionary Element: Organic Glow (Stage 1) */}
      <motion.div 
        style={{ 
          opacity: useTransform(progress, [0, 0.5], [0, 0.4]),
          scale: useTransform(progress, [0, 1], [0.8, 1.1])
        }}
        className="absolute left-[-10%] top-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]"
      />

      <div className="mx-auto max-w-[1280px]">
        {/* Header - Evolves via Blur and Opacity */}
        <motion.div 
          style={{ opacity: headerOpacity, filter: headerBlur }}
          className="mb-16 text-center"
        >
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[3px]"
            style={{ color: "#00c2ff" }}
          >
            Our Services
          </p>
          <h2
            className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl"
            style={{ color: "var(--text-primary)" }}
          >
            What We <span className="gradient-text">Offer</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((service, i) => (
            <StaggeredEvolution key={i} index={i} progress={progress}>
              <GlassCard className="group relative h-full overflow-hidden">
                {/* Evolution Detail: Animated Border/Line (Stage 3) */}
                {/* <div
                  className="absolute left-0 right-0 top-0 h-[2px] opacity-0 transition-all duration-700 group-hover:opacity-100"
                  style={{
                    background: "linear-gradient(90deg, #00c2ff, #00ff9d)",
                    boxShadow: "0 0 15px rgba(0, 194, 255, 0.5)"
                  }}
                /> */}
                
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, rgba(0,194,255,0.1), rgba(0,255,157,0.1))",
                    border: "1px solid rgba(0,194,255,0.2)",
                  }}
                >
                  <service.icon size={24} style={{ color: "#00c2ff" }} />
                </div>

                <h3
                  className="mb-2 text-lg font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {service.title}
                </h3>
                
                <p
                  className="mb-4 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {service.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-3 py-1 text-[11px] font-semibold transition-colors duration-300 hover:bg-[#00c2ff20]"
                      style={{
                        background: "rgba(0,194,255,0.07)",
                        border: "1px solid rgba(0,194,255,0.2)",
                        color: "#00c2ff",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </StaggeredEvolution>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Individual Card Evolution Wrapper
 * Driving: Opacity (0 -> 1), Blur (12 -> 0), Scale (0.97 -> 1)
 */
function StaggeredEvolution({ children, index, progress }: any) {
  // Har card ke liye unique scroll window jahan wo evolve hoga
  const start = 0.10 + (index * 0.08)
  const end = start + 0.10

  const opacity = useTransform(progress, [start, end], [0, 1])
  const blur = useTransform(progress, [start, end], ["blur(15px)", "blur(0px)"])
  const scale = useTransform(progress, [start, end], [0.97, 1])

  return (
    <motion.div 
      style={{ 
        opacity, 
        filter: blur,
        scale 
      }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}