import { useEffect, useRef } from 'react'
import { THEME_EVENT, prefersReducedMotion } from '../lib/effects'

const RADIUS = 34

/** Grille d'hexagones (forme du logo) qui s'allume en orange au passage de la souris. */
const HexField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const area = canvas?.parentElement
    if (!canvas || !context || !area) return

    const stepX = RADIUS * 1.5
    const stepY = RADIUS * Math.sqrt(3)
    let cells: { x: number; y: number; heat: number }[] = []
    let line = ''
    let frame = 0
    let visible = true
    const pointer = { x: -999, y: -999 }

    const trace = (x: number, y: number, radius: number) => {
      context.beginPath()
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i
        context.lineTo(x + radius * Math.cos(angle), y + radius * Math.sin(angle))
      }
      context.closePath()
    }

    const draw = () => {
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
      context.strokeStyle = line
      context.lineWidth = 1
      for (const { x, y } of cells) {
        trace(x, y, RADIUS - 1)
        context.stroke()
      }
      for (const { x, y, heat } of cells) {
        if (heat < 0.02) continue
        context.fillStyle = `rgba(255, 122, 0, ${heat * 0.85})`
        trace(x, y, (RADIUS - 2) * (0.55 + heat * 0.45))
        context.fill()
      }
    }

    // La boucle s'arrête dès que tout est éteint : aucun calcul au repos.
    const tick = () => {
      let active = false
      for (const cell of cells) {
        const near = 1 - Math.hypot(cell.x - pointer.x, cell.y - pointer.y) / 130
        cell.heat = Math.max(cell.heat * 0.94, near)
        if (cell.heat > 0.02) active = true
        else cell.heat = 0
      }
      draw()
      frame = active && visible ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!frame && visible && !prefersReducedMotion()) frame = requestAnimationFrame(tick)
    }

    const setup = () => {
      const ratio = Math.min(devicePixelRatio, 2)
      const { clientWidth: width, clientHeight: height } = canvas
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      line = `rgb(${getComputedStyle(document.documentElement).getPropertyValue('--fg')} / 0.09)`
      cells = []
      for (let column = 0; column * stepX < width + RADIUS; column++) {
        for (let row = 0; row * stepY < height + RADIUS; row++) {
          cells.push({ x: column * stepX, y: row * stepY + (column % 2 ? stepY / 2 : 0), heat: 0 })
        }
      }
      draw()
    }

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
      wake()
    }
    const onLeave = () => {
      pointer.x = -999
    }

    setup()
    // Une onde d'accueil, visible aussi sur téléphone
    for (const cell of cells) if (Math.random() < 0.09) cell.heat = 0.35 + Math.random() * 0.65
    wake()

    const resize = new ResizeObserver(setup)
    resize.observe(canvas)
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    watcher.observe(canvas)
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    window.addEventListener(THEME_EVENT, setup)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watcher.disconnect()
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
      window.removeEventListener(THEME_EVENT, setup)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}

export default HexField
