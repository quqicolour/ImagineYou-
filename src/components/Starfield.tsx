import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  z: number
  size: number
  opacity: number
  speed: number
}

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext("2d")!

    let animationId: number
    let width: number
    let height: number

    const stars: Star[] = []
    const STAR_COUNT = 300

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    function initStars() {
      stars.length = 0
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: Math.random() * 2 + 0.5,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.3 + 0.05,
        })
      }
    }

    let frameCount = 0
    function animate() {
      frameCount++
      // 每2帧渲染一次，降低CPU占用
      if (frameCount % 2 !== 0) {
        animationId = requestAnimationFrame(animate)
        return
      }

      ctx.clearRect(0, 0, width, height)

      // 绘制深层背景渐变
      const gradient = ctx.createRadialGradient(
        width / 2, height * 0.7, 0,
        width / 2, height * 0.7, height
      )
      gradient.addColorStop(0, "rgba(15, 10, 40, 0.4)")
      gradient.addColorStop(0.5, "rgba(8, 6, 25, 0.2)")
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      for (const star of stars) {
        // 星星缓慢移动
        star.y -= star.speed * star.z
        if (star.y < 0) {
          star.y = height
          star.x = Math.random() * width
        }

        // 闪烁效果
        const twinkle = Math.sin(Date.now() * 0.001 * star.speed * 10 + star.x) * 0.3 + 0.7
        const alpha = star.opacity * twinkle

        // 绘制星星光晕
        const glowSize = star.size * star.z * 3
        const glowGradient = ctx.createRadialGradient(
          star.x, star.y, 0,
          star.x, star.y, glowSize
        )
        glowGradient.addColorStop(0, `rgba(200, 210, 255, ${alpha * 0.6})`)
        glowGradient.addColorStop(0.4, `rgba(180, 180, 255, ${alpha * 0.2})`)
        glowGradient.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = glowGradient
        ctx.beginPath()
        ctx.arc(star.x, star.y, glowSize, 0, Math.PI * 2)
        ctx.fill()

        // 绘制星星核心
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * star.z * 0.6, 0, Math.PI * 2)
        ctx.fill()
      }

      animationId = requestAnimationFrame(animate)
    }

    resize()
    initStars()
    animate()

    const handleResize = () => {
      resize()
      initStars()
    }
    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: "transparent" }}
    />
  )
}
