import React, { useEffect, useRef } from 'react'
import styles from './StarField.module.css'

// 🌟 StarField - Animated star background using Canvas
// This is a CLASS component as required
class StarField extends React.Component {
  constructor(props) {
    super(props)
    this.canvasRef = React.createRef()
    this.stars = []
    this.animationId = null
  }

  componentDidMount() {
    this.initCanvas()
    window.addEventListener('resize', this.handleResize)
  }

  componentWillUnmount() {
    // Cleanup animation and event listener
    if (this.animationId) cancelAnimationFrame(this.animationId)
    window.removeEventListener('resize', this.handleResize)
  }

  handleResize = () => {
    this.initCanvas()
  }

  initCanvas = () => {
    const canvas = this.canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Generate stars
    this.stars = []
    const count = Math.floor((canvas.width * canvas.height) / 3000)

    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random(),
        speed: Math.random() * 0.5 + 0.1,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        growing: Math.random() > 0.5,
        // Color variety: white, cyan, pink, gold
        color: ['255,255,255', '0,245,255', '255,45,120', '255,215,0'][Math.floor(Math.random() * 4)]
      })
    }

    this.animate(ctx, canvas)
  }

  animate = (ctx, canvas) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    this.stars.forEach(star => {
      // Twinkle effect
      if (star.growing) {
        star.opacity += star.twinkleSpeed
        if (star.opacity >= 1) star.growing = false
      } else {
        star.opacity -= star.twinkleSpeed
        if (star.opacity <= 0.1) star.growing = true
      }

      // Draw star
      ctx.beginPath()
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${star.color}, ${star.opacity})`
      ctx.fill()

      // Glow effect for larger stars
      if (star.radius > 1.5) {
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${star.color}, ${star.opacity * 0.15})`
        ctx.fill()
      }
    })

    this.animationId = requestAnimationFrame(() => this.animate(ctx, canvas))
  }

  render() {
    return (
      <canvas
        ref={this.canvasRef}
        className={styles.starCanvas}
      />
    )
  }
}

export default StarField
