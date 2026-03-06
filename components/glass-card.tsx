"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
}: GlassCardProps) {
  // Hover state track karne ke liye
  const [isHovered, setIsHovered] = useState(false)

  // Har ek line ki animation speed yaha se control hogi. 
  // 0.2s ka matlab hai pura border cover karne me 0.8s lagenge.
  const duration = 0.2

  return (
    <div
      className={cn(
        // 'relative' aur 'overflow-hidden' jaruri hai taaki lines card ke bahar na nikle
        "glass-card relative overflow-hidden", 
        hover && "glass-card-hover group",
        className
      )}
      onMouseEnter={() => hover && setIsHovered(true)}
      onMouseLeave={() => hover && setIsHovered(false)}
    >
      {/* 1. TOP BORDER (3 Colors: Green -> Purple -> Cyan) */}
      <motion.div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#00ff9d] via-purple-500 to-[#00c2ff] z-10"
        initial={{ width: 0 }}
        animate={{ width: isHovered ? "100%" : 0 }}
        transition={{ 
          duration, 
          ease: "linear", 
          delay: isHovered ? 0 : duration * 3 // Hover pe turant start, hatane pe last me reverse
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

      {/* MAIN CONTENT YAHAN AAYEGA */}
      {/* z-20 diya hai taaki border content ke niche rahe aur text properly click/select ho sake */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </div>
  )
}