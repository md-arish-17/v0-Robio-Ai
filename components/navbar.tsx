"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: isScrolled
            ? "rgba(5, 8, 16, 0.9)"
            : "rgba(5, 8, 16, 0.6)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          borderBottom: isScrolled
            ? "1px solid rgba(0, 194, 255, 0.1)"
            : "1px solid rgba(0, 194, 255, 0.04)",
        }}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 md:px-10 lg:px-20">
          <Link href="/" className="relative z-10">
            <span className="gradient-text text-2xl font-black tracking-tight">
              RoBio AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative py-2 text-sm font-medium transition-colors duration-300"
                style={{
                  color:
                    pathname === link.href
                      ? "#00c2ff"
                      : "var(--text-secondary)",
                }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 h-[2px] transition-all duration-300"
                  style={{
                    width: pathname === link.href ? "100%" : "0%",
                    background:
                      "linear-gradient(90deg, #00c2ff, #00ff9d)",
                  }}
                />
                <span className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #00c2ff, #00ff9d)",
                  }}
                />
              </Link>
            ))}
            <Link href="/contact" className="btn-primary text-sm">
              Book Appointment
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="relative z-10 md:hidden"
            style={{ color: "var(--text-primary)" }}
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
            style={{
              background: "rgba(5, 8, 16, 0.95)",
              backdropFilter: "blur(32px)",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  className="text-2xl font-bold transition-colors duration-300"
                  style={{
                    color:
                      pathname === link.href
                        ? "#00c2ff"
                        : "var(--text-primary)",
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <Link href="/contact" className="btn-primary mt-4 text-lg">
                Book Appointment
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
