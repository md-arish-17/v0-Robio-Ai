"use client"

import Link from "next/link"
import { Mail, Phone, Instagram, Linkedin } from "lucide-react"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/contact", label: "Book Appointment" },
]

export default function Footer() {
  return (
    <footer
      className="relative border-t"
      style={{
        background: "rgba(10, 15, 30, 0.95)",
        borderColor: "transparent",
        borderImage: "linear-gradient(90deg, transparent, #00c2ff33, #00ff9d33, transparent) 1",
      }}
    >
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:grid-cols-3 md:px-10 lg:px-20">
        {/* Logo & Tagline */}
        <div>
          <Link href="/">
            <span className="gradient-text text-2xl font-black tracking-tight">
              RoBio AI
            </span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Innovation at the Nexus of Robotics, Biotech & AI
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="https://instagram.com/RoBio_AI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
              }}
              aria-label="Instagram"
            >
              <Instagram size={18} style={{ color: "#00c2ff" }} />
            </a>
            <a
              href="https://linkedin.com/company/robio-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
              }}
              aria-label="LinkedIn"
            >
              <Linkedin size={18} style={{ color: "#00c2ff" }} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3
            className="mb-4 text-xs font-semibold uppercase tracking-[2px]"
            style={{ color: "#00c2ff" }}
          >
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm transition-colors duration-300 hover:text-[#00c2ff]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3
            className="mb-4 text-xs font-semibold uppercase tracking-[2px]"
            style={{ color: "#00c2ff" }}
          >
            Contact
          </h3>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href="mailto:robioai911@gmail.com"
                className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-[#00c2ff]"
                style={{ color: "var(--text-secondary)" }}
              >
                <Mail size={14} style={{ color: "#00c2ff" }} />
                robioai911@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+919302875141"
                className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-[#00c2ff]"
                style={{ color: "var(--text-secondary)" }}
              >
                <Phone size={14} style={{ color: "#00c2ff" }} />
                +91 9302875141
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/RoBio_AI"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-[#00c2ff]"
                style={{ color: "var(--text-secondary)" }}
              >
                <Instagram size={14} style={{ color: "#00c2ff" }} />
                @RoBio_AI
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div
        className="border-t px-5 py-6 text-center text-xs"
        style={{
          borderColor: "rgba(255,255,255,0.06)",
          color: "var(--text-muted)",
        }}
      >
        &copy; {new Date().getFullYear()} RoBio AI. All rights reserved. |
        Innovation at the Nexus of Robotics, Biotech & AI
      </div>
    </footer>
  )
}
