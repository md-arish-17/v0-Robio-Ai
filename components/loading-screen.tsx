"use client"

import { useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.play().catch((err) => console.log("Play error:", err))
    }

    const handleEnded = () => {
      sessionStorage.setItem("hasSeenIntro", "true")
      onFinish() // Ye parent (HomePage) ko batayega ki loader hata do
    }

    if (video) {
      video.addEventListener("ended", handleEnded)
      return () => video.removeEventListener("ended", handleEnded)
    }
  }, [onFinish])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-black"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          src="/loading-video.mp4"
          muted
          playsInline
          autoPlay
          preload="auto"
        />
      </motion.div>
    </AnimatePresence>
  )
}