"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

// NAYA: Kuch badhiya glow colors ka array (opacity 0.15 rakhi hai taaki effect smooth rahe)
const GLOW_COLORS = [
  "rgba(0, 255, 157, 0.45)",   // Neon Green
  "rgba(168, 85, 247, 0.5)",    // Purple
  "rgba(0, 194, 255, 0.45)",   // Cyan
  "rgba(236, 72, 153, 0.5)",    // Pink
  "rgba(250, 204, 21, 0.5)",   // Yellow/Gold
  "rgba(239, 68, 68, 0.45)",    // Red
]

export default function GlassCard({
  children,
  className = "",
  hover = true,
}: GlassCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  // NAYI STATE: Current glow color store karne ke liye
  const [glowColor, setGlowColor] = useState(GLOW_COLORS[0])
  
  const cardRef = useRef<HTMLDivElement>(null)
  const duration = 0.2

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  // NAYA FUNCTION: Hover start hone par color change karne ke liye
  const handleMouseEnter = () => {
    if (!hover) return;
    setIsHovered(true);
    
    // Random color select karna
    const randomIndex = Math.floor(Math.random() * GLOW_COLORS.length);
    setGlowColor(GLOW_COLORS[randomIndex]);
  }

  return (
    <div
      ref={cardRef}
      className={cn(
        "glass-card relative overflow-hidden", 
        hover && "glass-card-hover group",
        className
      )}
      onMouseEnter={handleMouseEnter} // Yahan update kiya hai
      onMouseLeave={() => hover && setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* GLOW EFFECT */}
      {hover && (
        <div
          className="pointer-events-none absolute -inset-px z-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            // Yahan dynamic glowColor use kiya hai
            background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}, transparent 40%)`,
          }}
        />
      )}

      {/* 1. TOP BORDER (3 Colors: Green -> Purple -> Cyan) */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#00ff9d] via-purple-500 to-[#00c2ff] z-10"
        initial={{ width: 0 }}
        animate={{ width: isHovered ? "100%" : 0 }}
        transition={{ 
          duration, 
          ease: "linear", 
          delay: isHovered ? 0 : duration * 3
        }}
      />

      {/* 2. RIGHT BORDER (Blue) */}
      <motion.div
        className="absolute top-0 right-0 w-[2px] bg-[#00c2ff] z-10"
        initial={{ height: 0 }}
        animate={{ height: isHovered ? "100%" : 0 }}
        transition={{ 
          duration, 
          ease: "linear", 
          delay: isHovered ? duration : duration * 2 
        }}
      />

      {/* 3. BOTTOM BORDER (Blue) */}
      <motion.div
        className="absolute bottom-0 right-0 h-[2px] bg-[#00c2ff] z-10"
        initial={{ width: 0 }}
        animate={{ width: isHovered ? "100%" : 0 }}
        transition={{ 
          duration, 
          ease: "linear", 
          delay: isHovered ? duration * 2 : duration 
        }}
      />

      {/* 4. LEFT BORDER (Blue) */}
      <motion.div
        className="absolute bottom-0 left-0 w-[2px] bg-[#00c2ff] z-10"
        initial={{ height: 0 }}
        animate={{ height: isHovered ? "100%" : 0 }}
        transition={{ 
          duration, 
          ease: "linear", 
          delay: isHovered ? duration * 3 : 0 
        }}
      />      

      {/* MAIN CONTENT */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </div>
  )
}