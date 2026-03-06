"use client"

import dynamic from "next/dynamic"
import { motion } from "framer-motion" // motion import kiya
import {
  Target,
  Telescope,
  Cpu,
  Cog,
  Dna,
  Globe,
  Linkedin,
} from "lucide-react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import GlassCard from "@/components/glass-card"
import EvolutionaryScroll from "@/components/scroll-reveal"

const ParticleBackground = dynamic(
  () => import("@/components/particle-background"),
  { ssr: false }
)

const coreValues = [
  {
    icon: Cpu,
    title: "AI Software & Intelligent Solutions",
    desc: "We craft AI systems that think, learn, and adapt — from intelligent APIs to full agentic platforms that operate autonomously.",
  },
  {
    icon: Cog,
    title: "Robotics & AI-Driven Automation",
    desc: "Precision engineering meets machine learning to create automation systems that go beyond programmed routines into genuine intelligent behavior.",
  },
  {
    icon: Dna,
    title: "AI & Robotics-Powered Biotechnology",
    desc: "Biology enhanced by intelligence — from smart prosthetics to AI-driven biotech research tools that advance human capability.",
  },
  {
    icon: Globe,
    title: "Custom Web & App Development",
    desc: "Crafting premium digital experiences with cutting-edge UI/UX, seamless performance, and unforgettable visual design.",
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
  }
]

const team = [
  {
    // name: "Co-Founder & CEO",
    // role: "Visionary Leadership & Strategy",
    // bio: "Driving the mission to converge AI, robotics, and biotechnology into unified intelligent systems that create real-world impact.",
    initials: "CF",
  },
  {
    // name: "Co-Founder & CTO",
    // role: "Engineering & Architecture",
    // bio: "Architecting the technical foundation — from AI models and robotic systems to premium web platforms — with precision and innovation.",
    initials: "CT",
  },
]

/**
 * Reusable Animation Wrapper (Same as WhyChooseSection logic)
 */
function EvolutionaryCard({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.15, // Stagger effect for grid
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

export default function AboutPage() {
  return (
    <>
      <ParticleBackground />
      <Navbar />

      <main className="relative z-10">

        {/* HERO - Biological */}
        <EvolutionaryScroll stage="biological">
          <section className="flex min-h-screen flex-col items-center justify-center px-5 pt-24 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[3px]" style={{ color: "#00c2ff" }}>
              About Us
            </p>

            <h1 className="text-balance text-4xl font-black tracking-tight md:text-6xl lg:text-7xl" style={{ color: "var(--text-primary)" }}>
              Innovation at the Nexus of{" "}
              <span className="gradient-text">
                Robotics, Biotech & AI
              </span>
            </h1>

            <div className="mx-auto mt-10 max-w-[700px]">
              <p className="text-base leading-relaxed md:text-lg text-white">
                RoBio AI is a pioneering deep-tech startup operating where
                artificial intelligence, robotics, and biotechnology
                converge into unified intelligent systems.
              </p>

              <p className="mt-4 text-base leading-relaxed md:text-lg text-white">
                We engineer tomorrow&apos;s solutions — from autonomous
                robotic systems and AI-powered software to bionic interfaces
                and intelligent web platforms.
              </p>

              <p className="mt-4 text-base leading-relaxed md:text-lg text-white">
                Our work exists at the boundary of what&apos;s possible,
                driven by curiosity, precision, and an obsession with
                real-world impact.
              </p>
            </div>
          </section>
        </EvolutionaryScroll>


        {/* MISSION & VISION - Neural */}
        <EvolutionaryScroll stage="neural">
          <section className="section-padding">
            <div className="mx-auto max-w-[1280px]">

              <div className="mb-12 text-center">
                <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
                  Mission & <span className="gradient-text">Vision</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                <EvolutionaryCard index={0}>
                  <GlassCard gradient className="h-full">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{
                        background: "linear-gradient(135deg, rgba(0,194,255,0.1), rgba(0,255,157,0.1))",
                        border: "1px solid rgba(0,194,255,0.2)",
                      }}
                    >
                      <Target size={24} style={{ color: "#00c2ff" }} />
                    </div>
                    <h3 className="mb-3 text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                      Our Mission
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      To democratize access to advanced robotics, AI, and biotech by building intelligent, accessible, and world-class systems that create genuine human value.
                    </p>
                  </GlassCard>
                </EvolutionaryCard>

                <EvolutionaryCard index={1}>
                  <GlassCard gradient className="h-full">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{
                        background: "linear-gradient(135deg, rgba(0,194,255,0.1), rgba(0,255,157,0.1))",
                        border: "1px solid rgba(0,194,255,0.2)",
                      }}
                    >
                      <Telescope size={24} style={{ color: "#00c2ff" }} />
                    </div>
                    <h3 className="mb-3 text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                      Our Vision
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      To become a globally recognized innovation lab where AI, biology, and machines merge seamlessly — making intelligent systems a fundamental part of human existence.
                    </p>
                  </GlassCard>
                </EvolutionaryCard>

              </div>
            </div>
          </section>
        </EvolutionaryScroll>


        {/* CORE - Robotic */}
        <EvolutionaryScroll stage="robotic" className="">
          <section className="section-padding">
            <div className="mx-auto max-w-[1280px]">

              <div className="mb-12 text-center">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[3px]" style={{ color: "#00c2ff" }}>
                  Core Competencies
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
                  What We <span className="gradient-text">Build</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {coreValues.map((val, i) => (
                  <EvolutionaryCard key={i} index={i}>
                    <GlassCard className="h-full">
                      <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-2xl"
                        style={{
                          background: "linear-gradient(135deg, rgba(0,194,255,0.1), rgba(0,255,157,0.1))",
                          border: "1px solid rgba(0,194,255,0.2)",
                        }}
                      >
                        <val.icon size={28} style={{ color: "#00c2ff" }} />
                      </div>
                      <h3 className="mb-2 text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                        {val.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {val.desc}
                      </p>
                    </GlassCard>
                  </EvolutionaryCard>
                ))}
              </div>

            </div>
          </section>
        </EvolutionaryScroll>


        {/* TEAM - Robotic */}
        <EvolutionaryScroll stage="robotic">
          <section className="section-padding">
            <div className="mx-auto max-w-[1280px]">

              <div className="mb-12 text-center">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[3px]" style={{ color: "#00c2ff" }}>
                  The Team
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl" style={{ color: "var(--text-primary)" }}>
                  Meet <span className="gradient-text">Our Team</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {team.map((member, i) => (
                  <EvolutionaryCard key={i} index={i}>
                    <GlassCard className="text-center h-full">
                      <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-md"
                        style={{
                          background: "linear-gradient(135deg, rgba(0,194,255,0.15), rgba(0,255,157,0.15))",
                          border: "2px solid rgba(0,194,255,0.2)",
                          width:"100%",
                          height:"300px"
                        }}
                      >
                        <span className="text-3xl font-black" style={{ color: "#00c2ff" }}>
                          {member.initials}
                        </span>
                      </div>
                      {/* <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[1px]" style={{ color: "#00ff9d" }}>
                        {member.role}
                      </p>
                      <p className="mx-auto mt-4 max-w-[340px] text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {member.bio}
                      </p> */}
                      <div className="mt-5 flex justify-center">
                        <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg"
                          style={{
                            background: "rgba(0,194,255,0.07)",
                            border: "1px solid rgba(0,194,255,0.15)",
                          }}
                        >
                          <Linkedin size={16} style={{ color: "#00c2ff" }} />
                        </a>
                      </div>
                    </GlassCard>
                  </EvolutionaryCard>
                ))}
              </div>

            </div>
          </section>
        </EvolutionaryScroll>

      </main>

      <Footer />
    </>
  )
}