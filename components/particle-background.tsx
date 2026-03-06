import { useEffect, useRef } from "react"

interface Particle {
  x: number; y: number; z: number;
  baseX: number; baseY: number; baseZ: number;
  color: string;
  size: number;
}

export default function FuturisticBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    let w = window.innerWidth
    let h = window.innerHeight
    let frame = 0
    let animationFrameId: number

    let targetCamX = 0
    let targetCamY = 0
    let camX = 0
    let camY = 0

    const COLORS = {
      bgDeep: "#050810",
      primaryCyan: "#00c2ff",
      secondaryGreen: "#00ff9d",
      deepBlue: "#0084ff",
      teal: "#00d4aa",
    }

    let particles: Particle[] = []

    const PI2 = Math.PI * 2
    const cos = Math.cos
    const sin = Math.sin

    const resize = () => {
      const newW = window.innerWidth
      const newH = window.innerHeight

      // FIX: Mobile scrolling me sirf height change hoti he (URL bar ki wajah se), width nahi.
      // Agar width same hai, toh canvas ko reset mat karo. Isse flicker/reload fix ho jayega.
      const isMobile = window.innerWidth <= 768;
      if (isMobile && newW === w) return;
      
      // Desktop ke minor vertical resizes ignore karne ke liye
      if (newW === w && Math.abs(newH - h) < 150) return;

      w = canvas.width = newW
      h = canvas.height = newH
    }

    const project = (x: number, y: number, z: number) => {
      const perspective = 800
      if (z < -perspective) return { x: 0, y: 0, scale: 0, visible: false }
      const scale = perspective / (perspective + z)
      return {
        x: w / 2 + (x - camX) * scale,
        y: h / 2 + (y - camY) * scale,
        scale,
        visible: true
      }
    }

    const rotate3D = (x: number, y: number, z: number, pitch: number, yaw: number) => {
      const cosX = cos(pitch), sinX = sin(pitch)
      const y1 = y * cosX - z * sinX
      const z1 = y * sinX + z * cosX
      const cosY = cos(yaw), sinY = sin(yaw)
      const x2 = x * cosY + z1 * sinY
      const z2 = -x * sinY + z1 * cosY
      return { x: x2, y: y1, z: z2 }
    }

    const init = () => {
      particles = []
      const count = 350
      for (let i = 0; i < count; i++) {
        const u = Math.random()
        const v = Math.random()
        const theta = PI2 * u
        const phi = Math.acos(2 * v - 1)
        const radius = 200 + Math.random() * 600
        const x = radius * sin(phi) * cos(theta)
        const y = radius * sin(phi) * sin(theta)
        const z = radius * cos(phi)
        const colorPalette = [COLORS.primaryCyan, COLORS.secondaryGreen, COLORS.deepBlue]
        const color = colorPalette[Math.floor(Math.random() * colorPalette.length)]
        particles.push({ x, y, z, baseX: x, baseY: y, baseZ: z, color, size: 1 + Math.random() * 2 })
      }
    }

    const drawCyberRing = (radius: number, angleX: number, angleY: number, color: string, dash: boolean = false) => {
      ctx.beginPath()
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      if (dash) ctx.setLineDash([10, 20])
      else ctx.setLineDash([])
      const segments = 60
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * PI2
        const px = radius * cos(theta)
        const pz = radius * sin(theta)
        const rotated = rotate3D(px, 0, pz, angleX, angleY)
        rotated.z += 300
        const proj = project(rotated.x, rotated.y, rotated.z)
        if (!proj.visible) continue
        if (i === 0) ctx.moveTo(proj.x, proj.y)
        else ctx.lineTo(proj.x, proj.y)
      }
      ctx.stroke()
      ctx.setLineDash([])
    }

    const animate = () => {
      frame++
      const time = frame * 0.005

      camX += (targetCamX - camX) * 0.05
      camY += (targetCamY - camY) * 0.05

      ctx.fillStyle = COLORS.bgDeep
      ctx.fillRect(0, 0, w, h)

      const coreProj = project(0, 0, 300)
      if (coreProj.visible) {
        const pulse = sin(time * 3) * 10
        const gradient = ctx.createRadialGradient(coreProj.x, coreProj.y, 0, coreProj.x, coreProj.y, coreProj.scale * (100 + pulse))
        gradient.addColorStop(0, "rgba(0, 194, 255, 0.4)")
        gradient.addColorStop(0.5, "rgba(0, 255, 157, 0.1)")
        gradient.addColorStop(1, "transparent")
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(coreProj.x, coreProj.y, coreProj.scale * 150, 0, PI2)
        ctx.fill()
      }

      drawCyberRing(250, time * 0.5, time * 0.8, `rgba(0, 194, 255, 0.3)`)
      drawCyberRing(300, -time * 0.3, time * 0.4, `rgba(0, 255, 157, 0.2)`, true)
      drawCyberRing(350, time * 0.2, -time * 0.6, `rgba(0, 132, 255, 0.2)`)

      const groupRotationX = time * 0.2
      const groupRotationY = time * 0.3
      const projectedNodes: Array<Particle & { px: number; py: number; scale: number }> = []

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x = p.baseX + sin(time * 2 + p.baseY) * 20
        p.y = p.baseY + cos(time * 2 + p.baseX) * 20
        p.z = p.baseZ + sin(time * 2 + p.baseZ) * 20
        const rotated = rotate3D(p.x, p.y, p.z, groupRotationX, groupRotationY)
        rotated.z += 300
        const proj = project(rotated.x, rotated.y, rotated.z)
        if (proj.visible) {
          projectedNodes.push({ ...p, px: proj.x, py: proj.y, scale: proj.scale })
        }
      }

      ctx.lineWidth = 0.5
      ctx.strokeStyle = COLORS.teal

      for (let i = 0; i < projectedNodes.length; i++) {
        const n1 = projectedNodes[i]
        let connections = 0
        for (let j = i + 1; j < projectedNodes.length; j++) {
          if (connections > 3) break
          const n2 = projectedNodes[j]
          const dx = n1.px - n2.px
          const dy = n1.py - n2.py
          const distSq = dx * dx + dy * dy
          if (distSq < 10000) {
            const dist = Math.sqrt(distSq)
            const opacity = (1 - dist / 100) * 0.3
            ctx.globalAlpha = opacity
            ctx.beginPath()
            ctx.moveTo(n1.px, n1.py)
            ctx.lineTo(n2.px, n2.py)
            ctx.stroke()
            connections++
          }
        }
        ctx.globalAlpha = 1
        ctx.fillStyle = n1.color
        ctx.beginPath()
        ctx.arc(n1.px, n1.py, n1.size * n1.scale, 0, PI2)
        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    const handleMouseMove = (e: MouseEvent) => {
      targetCamX = ((e.clientX / w) * 2 - 1) * 200
      targetCamY = ((e.clientY / h) * 2 - 1) * 200
    }

    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove)

    w = canvas.width = window.innerWidth
    h = canvas.height = window.innerHeight

    init()
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{
        background: "#050810",
        pointerEvents: "auto",
        width: "100vw",
        height: "100vh", // FIX: Changed from 100dvh to 100vh to avoid layout shifts on scroll
        willChange: "transform",
        transform: "translateZ(0)",
      }}
    />
  )
}