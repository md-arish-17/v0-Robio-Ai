
"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"

/* ----------------------------- */
/* ----- THE CONTENT LOADER ----- */
/* ----------------------------- */
const ContentLoader = () => {
  const [progress, setProgress] = useState(0)
  
  // Simulate loading progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 100 : prev + Math.random() * 15))
    }, 150)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#020617] overflow-hidden"
    >
      
      {/* Premium Neural Background Pulse */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))]" />
      {/* --- LOGO NEURAL HALO --- */}
    <div className="relative mb-24 flex items-center justify-center">
      
      {/* Outer Soft Glow */}
      <motion.div
        className="absolute w-40 h-40 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(56,189,248,0.15) 40%, transparent 70%)",
          filter: "blur(18px)",
        }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Glass Halo Ring */}
      <div
        className="absolute w-44 h-44 rounded-full"
        style={{
          border: "1px solid rgba(56,189,248,0.35)",
          boxShadow:
            "0 0 40px rgba(56,189,248,0.25), inset 0 0 25px rgba(56,189,248,0.15)",
          backdropFilter: "blur(6px)",
        }}
      />

      {/* Logo */}
      <motion.div
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        <Image
          src="/image1.png"   // transparent logo
          alt="RoBioAI Logo"
          width={180}
          height={180}
          priority
          className="drop-shadow-[0_0_25px_rgba(56,189,248,0.45)] object-cover h-[100%] w-[100%] rounded-full"
        />
      </motion.div>
    </div>

      {/* --- BOTTOM PROGRESS SECTION --- */}
      <div className="w-64 flex flex-col items-center gap-3">
        {/* Curved Progress Bar */}
        <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden shadow-inner backdrop-blur-sm border border-slate-700/50">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-cyan-300 rounded-full relative"
            initial={{ width: "0%" }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          >
            {/* Little glowing tip on the progress bar */}
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/50 blur-[2px] rounded-full" />
          </motion.div>
        </div>
        
        {/* Sci-Fi Text Details */}
        <div className="flex justify-between w-full text-[9px] tracking-[0.2em] text-cyan-500/70 uppercase font-mono px-1">
          <span>Sys.Boot</span>
          <span>{Math.round(Math.min(progress, 100))}%</span>
        </div>
      </div>

    </motion.div>
  )
}

/* ----------------------------- */
/* ----- MAIN ROUTE HANDLER ----- */
/* ----------------------------- */
export default function RouteLoader() {
  const pathname = usePathname()
  const [loading, setLoading] = useState(false)
  const isFirstMount = useRef(true)

  useEffect(() => {
    // 1. Skip the very first render
    if (isFirstMount.current) {
      isFirstMount.current = false
      return
    }

    // 2. Trigger loader on route change
    setLoading(true)

    // 3. Keep the premium 1.2s - 2s feel
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000) 

    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <AnimatePresence mode="wait">
      {loading && <ContentLoader key="route-loader" />}
    </AnimatePresence>
  )
}