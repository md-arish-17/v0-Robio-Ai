"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import {
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Check,
  ChevronDown,
  Send,
} from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import EvolutionaryScroll from "@/components/scroll-reveal"
import GlassCard from "@/components/glass-card"

const ParticleBackground = dynamic(
  () => import("@/components/particle-background"),
  { ssr: false }
)

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9302875141",
    href: "https://wa.me/919302875141?text=Hello%20RoBio%20AI%2C%20I%20want%20to%20book%20an%20appointment",
    hoverColor: "#00c2ff",
  },
  {
    icon: Mail,
    label: "Email",
    value: "robioai911@gmail.com",
    href: "mailto:robioai911@gmail.com",
    hoverColor: "#00ff9d",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@RoBio_AI",
    href: "https://instagram.com/RoBio_AI",
    hoverColor: "#E1306C",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "RoBio AI",
    href: "https://www.linkedin.com/in/amaan-khan-1928723b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    hoverColor: "#0A66C2",
  },
]

const services = [
  "AI Software",
  "Robotics",
  "Biotechnology",
  "Web Development",
  "Other",
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email"
    if (!formData.message.trim()) newErrors.message = "Message is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    const message = `
  New Appointment Request

  Name: ${formData.name}
  Email: ${formData.email}
  Phone: ${formData.phone || "Not provided"}
  Service: ${formData.service || "Not selected"}

  Message:
  ${formData.message}
    `

    const mailtoURL = `mailto:robioai911@gmail.com?subject=${encodeURIComponent(
      "New Appointment Request"
    )}&body=${encodeURIComponent(message)}`

    // small delay for animation feel
    setTimeout(() => {
      window.location.href = mailtoURL
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 600)
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const inputBaseStyle = {
    background: "rgba(17, 24, 39, 0.6)",
    border: "1px solid rgba(255,255,255,0.06)",
    color: "var(--text-primary)",
    borderRadius: "12px",
    padding: "14px 16px",
    width: "100%",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.3s ease",
  }

  const inputFocusClass =
    "focus:border-[#00c2ff] focus:shadow-[0_0_20px_rgba(0,194,255,0.15)]"

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        {/* Hero */}
        <section className="flex min-h-[50vh] flex-col items-center justify-center px-5 pt-24 text-center">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(0,194,255,0.08), transparent 70%)",
            }}
          />
          <EvolutionaryScroll stage="biological">
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-[3px]"
              style={{ color: "#00c2ff" }}
            >
              Contact
            </p>
            <h1
              className="text-balance text-4xl font-black tracking-tight md:text-6xl lg:text-7xl"
              style={{ color: "var(--text-primary)" }}
            >
              Let&apos;s Build the Future{" "}
              <span className="gradient-text">Together</span>
            </h1>
            <p
              className="mx-auto mt-5 max-w-[500px] text-base leading-relaxed md:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              Schedule a consultation or reach out directly. We respond
              within 24 hours.
            </p>
          </EvolutionaryScroll>
        </section>

        {/* Contact Cards */}
        <section className="section-padding pt-12">
          <div className="mx-auto max-w-[1280px]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {contactInfo.map((info, i) => (
                <EvolutionaryScroll  stage="neural" key={i} delay={i * 0.08}>
                  <a
                    href={info.href}
                    target={
                      info.label === "Instagram" ||
                      info.label === "LinkedIn" ||
                      info.label === "Email"
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <GlassCard className="group text-center transition-all duration-300 hover:border-[rgba(0,194,255,0.25)]">
                      <div
                        className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(0,194,255,0.1), rgba(0,255,157,0.1))",
                          border: "1px solid rgba(0,194,255,0.2)",
                        }}
                      >
                        <info.icon
                          size={20}
                          style={{ color: "#00c2ff" }}
                          className="transition-colors duration-300"
                        />
                      </div>
                      <p
                        className="text-xs font-semibold uppercase tracking-[2px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {info.label}
                      </p>
                      <p
                        className="mt-1 text-sm font-medium transition-colors duration-300 group-hover:text-[#00c2ff]"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {info.value}
                      </p>
                    </GlassCard>
                  </a>
                </EvolutionaryScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="section-padding">
          <div className="mx-auto max-w-[700px]">
            <EvolutionaryScroll stage="robotic">
              <GlassCard gradient className="relative overflow-hidden">
                {/* Radial glow behind form */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,194,255,0.06), transparent 60%)",
                  }}
                />

                <div className="relative z-10">
                  <h2
                    className="mb-2 text-2xl font-extrabold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Book Appointment
                  </h2>
                  <p
                    className="mb-8 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Fill in the details and we&apos;ll get back to you
                    shortly.
                  </p>

                  <AnimatePresence mode="wait">
                    {isSubmitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center py-12 text-center"
                      >
                        <motion.div
                          className="mb-6 flex h-16 w-16 items-center justify-center rounded-full"
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(0,194,255,0.15), rgba(0,255,157,0.15))",
                            border:
                              "2px solid rgba(0,255,157,0.3)",
                          }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.2,
                            type: "spring",
                            stiffness: 200,
                          }}
                        >
                          <Check
                            size={28}
                            style={{ color: "#00ff9d" }}
                          />
                        </motion.div>
                        <h3
                          className="text-xl font-bold"
                          style={{
                            color: "var(--text-primary)",
                          }}
                        >
                          Message Sent!
                        </h3>
                        <p
                          className="mt-2 text-sm"
                          style={{
                            color: "var(--text-secondary)",
                          }}
                        >
                          We&apos;ll get back to you within 24 hours.
                        </p>
                        <button
                          onClick={() => {
                            setIsSubmitted(false)
                            setFormData({
                              name: "",
                              email: "",
                              phone: "",
                              service: "",
                              message: "",
                            })
                          }}
                          className="btn-ghost mt-6 text-sm"
                        >
                          Send Another
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-5"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        {/* Name */}
                        <div>
                          <label
                            htmlFor="name"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-[1px]"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            Full Name
                          </label>
                          <input
                            id="name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={inputFocusClass}
                            style={{
                              ...inputBaseStyle,
                              borderColor: errors.name
                                ? "rgba(255,77,109,0.5)"
                                : "rgba(255,255,255,0.06)",
                            }}
                          />
                          {errors.name && (
                            <p
                              className="mt-1 text-xs"
                              style={{ color: "#ff4d6d" }}
                            >
                              {errors.name}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div>
                          <label
                            htmlFor="email"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-[1px]"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            Email Address
                          </label>
                          <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@email.com"
                            className={inputFocusClass}
                            style={{
                              ...inputBaseStyle,
                              borderColor: errors.email
                                ? "rgba(255,77,109,0.5)"
                                : "rgba(255,255,255,0.06)",
                            }}
                          />
                          {errors.email && (
                            <p
                              className="mt-1 text-xs"
                              style={{ color: "#ff4d6d" }}
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <label
                            htmlFor="phone"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-[1px]"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            Phone Number
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 XXXXXXXXXX"
                            className={inputFocusClass}
                            style={inputBaseStyle}
                          />
                        </div>

                        {/* Service */}
                        <div>
                          <label
                            htmlFor="service"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-[1px]"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            Service Interest
                          </label>
                          <div className="relative">
                            <select
                              id="service"
                              name="service"
                              value={formData.service}
                              onChange={handleChange}
                              className={`appearance-none ${inputFocusClass}`}
                              style={inputBaseStyle}
                            >
                              <option value="">
                                Select a service
                              </option>
                              {services.map((s) => (
                                <option
                                  key={s}
                                  value={s}
                                  style={{
                                    background:
                                      "#111827",
                                    color: "#e8f0ff",
                                  }}
                                >
                                  {s}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              size={16}
                              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                              style={{
                                color: "var(--text-muted)",
                              }}
                            />
                          </div>
                        </div>

                        {/* Message */}
                        <div>
                          <label
                            htmlFor="message"
                            className="mb-1.5 block text-xs font-semibold uppercase tracking-[1px]"
                            style={{
                              color: "var(--text-muted)",
                            }}
                          >
                            Message / Project Brief
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your project..."
                            className={`resize-none ${inputFocusClass}`}
                            style={{
                              ...inputBaseStyle,
                              borderColor: errors.message
                                ? "rgba(255,77,109,0.5)"
                                : "rgba(255,255,255,0.06)",
                            }}
                          />
                          {errors.message && (
                            <p
                              className="mt-1 text-xs"
                              style={{ color: "#ff4d6d" }}
                            >
                              {errors.message}
                            </p>
                          )}
                        </div>

                        {/* Submit */}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-primary flex w-full items-center justify-center gap-2 text-sm disabled:opacity-60"
                        >
                          {isSubmitting ? (
                            <motion.div
                              className="h-5 w-5 rounded-full border-2 border-t-transparent"
                              style={{
                                borderColor:
                                  "rgba(10,15,30,0.3)",
                                borderTopColor: "#0a0f1e",
                              }}
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                            />
                          ) : (
                            <>
                              <Send size={16} />
                              Book Appointment
                            </>
                          )}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </GlassCard>
            </EvolutionaryScroll>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
