"use client"

import { useRef } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import {
  ExternalLink,
  Bot,
  PartyPopper,
  Shirt,
  Hand,
  BrainCircuit,
} from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import GlassCard from "@/components/glass-card"

const ParticleBackground = dynamic(
  () => import("@/components/particle-background"),
  { ssr: false }
)

const liveProjects = [
  {
    icon: Bot,
    name: "Robotwala",
    type: "Robotics E-Commerce Platform",
    desc: "A dual-presence robotics platform combining an informational website and a full e-commerce shop. Designed for robotics products, components, and services.",
    links: [
      { label: "robotwala.org", url: "https://robotwala.org" },
      { label: "robotwala.shop", url: "https://robotwala.shop" },
    ],
    tags: [
      { label: "Web Platform", color: "cyan" },
      { label: "Live", color: "green" },
      { label: "E-Commerce", color: "teal" },
    ],
  },
  {
    icon: PartyPopper,
    name: "Zariya Business Solution",
    type: "Expo & Event Organizer Platform",
    desc: "Professional event organizer and business expo platform. Built to support event discovery, registration, and business networking with lead generation flows.",
    links: [
      { label: "zariyabusiness.com", url: "https://zariyabusiness.com" },
    ],
    tags: [
      { label: "Web Platform", color: "cyan" },
      { label: "Live", color: "green" },
      { label: "B2B", color: "teal" },
    ],
  },
  {
    icon: Shirt,
    name: "ThandaKapda LLP",
    type: "Fashion E-Commerce Store",
    desc: "A complete e-commerce solution for a clothing brand specializing in cool and comfortable fashion. Product catalog, shopping cart, and checkout flows with a modern premium storefront.",
    links: [
      { label: "thandakapda.co", url: "https://thandakapda.co" },
    ],
    tags: [
      { label: "E-Commerce", color: "cyan" },
      { label: "Live", color: "green" },
      { label: "Fashion", color: "teal" },
    ],
  },
]

const rdProjects = [
  {
    icon: Hand,
    name: "Smart Bionic Hand",
    type: "Robotics x Biotechnology",
    desc: "Active R&D project developing a smart bionic prosthetic hand with AI-driven motor control, neural signal interpretation, and precision actuators. Bridging robotics and biotechnology for real-world human augmentation.",
    tags: [
      { label: "In Development", color: "orange" },
      { label: "Robotics", color: "cyan" },
      { label: "Biotech", color: "green" },
      { label: "AI-Powered", color: "teal" },
    ],
  },
  {
    icon: BrainCircuit,
    name: "Agentic RAG & AI Systems",
    type: "Artificial Intelligence Research",
    desc: "Building next-generation Agentic Retrieval-Augmented Generation (RAG) systems — AI agents capable of autonomous reasoning, memory, tool use, and real-time knowledge retrieval.",
    tags: [
      { label: "In Development", color: "orange" },
      { label: "AI / LLM", color: "cyan" },
      { label: "Agentic Systems", color: "teal" },
      { label: "RAG", color: "green" },
    ],
  },
]

const tagColors: Record<string, { bg: string; border: string; text: string }> = {
  cyan: { bg: "rgba(0,194,255,0.07)", border: "rgba(0,194,255,0.25)", text: "#00c2ff" },
  green: { bg: "rgba(0,255,157,0.07)", border: "rgba(0,255,157,0.25)", text: "#00ff9d" },
  teal: { bg: "rgba(0,212,170,0.07)", border: "rgba(0,212,170,0.25)", text: "#00d4aa" },
  orange: { bg: "rgba(255,154,60,0.07)", border: "rgba(255,154,60,0.25)", text: "#ff9a3c" },
}

export default function PortfolioPage() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 25 })

  const cardVariants = 
  {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  }

  return (
    // yahan se maine bg-[#020617] hata diya hai
    <div ref={containerRef} className="relative">
      <ParticleBackground />
      <Navbar />
      
      {/* yahan z-10 ki jagah z-20 kar diya gaya hai */}
      <main className="relative z-20">
        {/* --- HERO SECTION --- */}
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-24 text-center">
          <motion.div
            variants={cardVariants}
            initial={{ opacity: 0, filter: "blur(20px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[3px]" style={{ color: "#00c2ff" }}>
              Portfolio
            </p>
            <h1 className="text-balance text-4xl font-black tracking-tight md:text-6xl lg:text-7xl" style={{ color: "var(--text-primary)" }}>
              Our <span className="gradient-text">Innovations</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[600px] text-base leading-relaxed md:text-lg text-[#94a3b8]">
              A showcase of live products, platforms, and deep-tech R&D born at the intersection of AI, Robotics, and Biotechnology.
            </p>
          </motion.div>
        </section>

        {/* --- LIVE PROJECTS SECTION --- */}
        <section className="section-padding">
          <div className="mx-auto max-w-[1280px]">
            <EvolutionHeader label="Live Projects" title="Shipped & Running" color="#00ff9d" />
            
            <div className="flex flex-col gap-6">
              {liveProjects.map((project, i) => (
                <ProjectEvolutionWrapper key={i} index={i} type="live">
                  <GlassCard className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,194,255,0.1)]">
                    <div className="flex flex-col gap-6 md:flex-row md:items-start">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#00c2ff10] border border-[#00c2ff20]">
                        <project.icon size={24} style={{ color: "#00c2ff" }} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-white">{project.name}</h3>
                            <p className="mt-0.5 text-xs font-semibold uppercase text-[#00ff9d]">{project.type}</p>
                          </div>
                          <span className="hidden shrink-0 rounded-full px-3 py-1 text-[11px] font-bold md:inline-block bg-[#00ff9d10] border border-[#00ff9d25] text-[#00ff9d]">
                            Live
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">{project.desc}</p>

                        <div className="mt-4 flex flex-wrap gap-4">
                          {project.links.map((link) => {
                            const base = tagColors.cyan
                            const hover = tagColors.green

                            return (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-300"
                                style={{
                                  background: base.bg,
                                  border: `1px solid ${base.border}`,
                                  color: base.text,
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.background = hover.bg
                                  e.currentTarget.style.border = `1px solid ${hover.border}`
                                  e.currentTarget.style.color = hover.text
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.background = base.bg
                                  e.currentTarget.style.border = `1px solid ${base.border}`
                                  e.currentTarget.style.color = base.text
                                }}
                              >
                                <ExternalLink size={12} />
                                {link.label}
                              </a>
                            )
                          })}
                        </div>
                        

                        <div className="mt-4 flex flex-wrap gap-2">
                          {/* {project.tags.map((tag) => {
                            const c = tagColors[tag.color] || tagColors.cyan
                            return (
                              <span key={tag.label} className="rounded-full px-3 py-1 text-[11px] font-semibold" style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
                                {tag.label}
                              </span>
                            )
                          })} */}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </ProjectEvolutionWrapper>
              ))}
            </div>
          </div>
        </section>

        {/* --- R&D PROJECTS SECTION --- */}
        <section className="section-padding">
          <div className="mx-auto max-w-[1280px]">
            <EvolutionHeader label="Active R&D" title="Currently Building" color="#ff9a3c" />

            <div className="flex flex-col gap-6">
              {rdProjects.map((project, i) => (
                <ProjectEvolutionWrapper key={i} index={i} type="rd">
                  <div className="group relative overflow-hidden rounded-2xl p-7 bg-[#ffffff03] backdrop-blur-xl border border-[#ff9a3c20] hover:border-[#ff9a3c50] transition-colors duration-500">
                    <div className="flex flex-col gap-6 md:flex-row md:items-start">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ff9a3c10] border border-[#ff9a3c20]">
                        <project.icon size={24} style={{ color: "#ff9a3c" }} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-white">{project.name}</h3>
                            <p className="mt-0.5 text-xs font-semibold uppercase text-[#ff9a3c]">{project.type}</p>
                          </div>
                          <span className="hidden shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold md:inline-flex bg-[#ff9a3c10] border border-[#ff9a3c25] text-[#ff9a3c]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff9a3c] animate-pulse" />
                            Building...
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">{project.desc}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.tags.map((tag) => {
                            const c = tagColors[tag.color] || tagColors.cyan
                            return (
                              <span key={tag.label} className="rounded-full px-3 py-1 text-[11px] font-semibold" style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
                                {tag.label}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </ProjectEvolutionWrapper>
              ))}
            </div>
          </div>
        </section>

        {/* --- CTA SECTION --- */}
        <section className="section-padding">
          <div className="mx-auto max-w-[1280px]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              variants={cardVariants}
              viewport={{ once: false }} // <--- once: false applied
              className="relative overflow-hidden rounded-3xl px-8 py-16 text-center md:px-16 bg-[#111827B3]  border border-white/10 backdrop-blur-2xl"
            >
              <h2 className="text-balance text-2xl font-extrabold tracking-tight md:text-4xl text-white">
                Have a project in mind?
              </h2>
              <p className="mx-auto mt-4 max-w-[400px] text-sm text-[#94a3b8]">Let's turn your vision into reality.</p>
              <Link href="/contact" className="btn-primary mt-8 inline-block text-sm">
                Book Appointment
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

/** * Reusable Evolution Header */
function EvolutionHeader({ label, title, color }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, margin: "-100px" }} // <--- once: false applied
      className="mb-12"
    >
      <span className="mb-2 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[2px]" style={{ background: `${color}10`, border: `1px solid ${color}40`, color }}>
        {label}
      </span>
      <h2 className="mt-4 text-2xl font-extrabold md:text-4xl text-white">{title}</h2>
    </motion.div>
  )
}

/** * Project Cards Evolutionary Wrapper */
function ProjectEvolutionWrapper({ children, index, type }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y:24 }}
      whileInView={{ opacity: 1, y:0 }}
      viewport={{ once: false, margin: "-50px" }} // <--- once: false applied
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98] 
      }}
    >
      {children}
    </motion.div>
  )
}