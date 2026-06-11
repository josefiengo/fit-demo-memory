import { useEffect, useRef } from 'react'
import './App.css'

/* ── Canvas: distributed infrastructure graph ── */
function CosmicCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let raf = 0
    let t = 0

    // Node types with labels — real infra concepts
    const NODE_TYPES = [
      { label: 'API', color: '#00b4ff' },
      { label: 'DB',  color: '#00ffaa' },
      { label: 'CDN', color: '#00b4ff' },
      { label: 'Auth', color: '#a78bfa' },
      { label: 'Cache', color: '#00ffaa' },
      { label: 'Queue', color: '#fbbf24' },
      { label: 'Edge', color: '#00b4ff' },
      { label: 'LLM', color: '#a78bfa' },
      { label: 'CI/CD', color: '#fbbf24' },
      { label: 'DNS', color: '#00b4ff' },
      { label: 'S3', color: '#00ffaa' },
      { label: 'WS', color: '#a78bfa' },
      { label: 'K8s', color: '#fbbf24' },
      { label: 'VPC', color: '#00b4ff' },
      { label: 'FN', color: '#00ffaa' },
    ]

    type Node = {
      x: number; y: number; vx: number; vy: number
      r: number; label: string; color: string
      pulseOffset: number; glowPhase: number
    }
    type Packet = { from: number; to: number; progress: number; speed: number; color: string }

    let nodes: Node[] = []
    let packets: Packet[] = []

    const initNodes = () => {
      const W = canvas.width
      const H = canvas.height
      nodes = NODE_TYPES.map((nt, i) => ({
        x: 80 + Math.random() * (W - 160),
        y: 80 + Math.random() * (H - 160),
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: i < 4 ? 22 : 16,          // hub nodes larger
        label: nt.label,
        color: nt.color,
        pulseOffset: Math.random() * Math.PI * 2,
        glowPhase: Math.random() * Math.PI * 2,
      }))
      packets = []
    }

    // Edge list — which nodes are connected
    const EDGES: [number, number][] = [
      [0,1],[0,2],[0,3],[0,6],[0,9],
      [1,4],[1,10],[3,7],[3,11],
      [2,6],[2,9],[4,7],[5,8],
      [6,14],[7,11],[8,12],[9,13],
      [10,4],[11,5],[12,0],[13,2],[14,3],
    ]

    // ── Background: rain columns ──
    type RainCol = { x: number; y: number; speed: number; chars: string[]; opacity: number }
    let rainCols: RainCol[] = []
    const GLYPHS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ∑∆Ω∏∇⌘⌥⎋⌃{}[]<>/|\\#@$%&'

    const initRain = (W: number, H: number) => {
      rainCols = Array.from({ length: Math.floor(W / 18) }, (_, i) => ({
        x: i * 18 + 9,
        y: Math.random() * -H,
        speed: 0.6 + Math.random() * 1.2,
        chars: Array.from({ length: Math.floor(H / 14) + 2 }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
        opacity: 0.04 + Math.random() * 0.06,
      }))
    }
    initRain(canvas.width, canvas.height)

    const drawRain = (_W: number, H: number) => {
      ctx.font = '11px ui-monospace, Consolas, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      rainCols.forEach(col => {
        col.y += col.speed
        if (col.y > H + 20) {
          col.y = -14 * col.chars.length
          col.chars = col.chars.map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
        }
        col.chars.forEach((ch, i) => {
          const cy = col.y + i * 14
          if (cy < -14 || cy > H) return
          // Head char brighter
          const isHead = i === col.chars.length - 1
          const fade = Math.max(0, 1 - i / col.chars.length)
          if (isHead) {
            ctx.fillStyle = `rgba(180,240,255,${col.opacity * 6})`
          } else {
            ctx.fillStyle = `rgba(0,180,255,${col.opacity * fade})`
          }
          ctx.fillText(ch, col.x, cy)
        })
      })
    }

    // ── Background: scanlines ──
    const drawScanlines = (W: number, H: number) => {
      const lineH = 3
      const speed = (t * 0.4) % H
      for (let y = 0; y < H; y += lineH * 2) {
        const d = Math.abs(y - speed) / H
        const a = Math.max(0, 0.025 - d * 0.02)
        if (a <= 0) continue
        ctx.fillStyle = `rgba(0,200,255,${a})`
        ctx.fillRect(0, y, W, 1)
      }
    }

    // ── Background: floating hex values ──
    type HexFloat = { x: number; y: number; vy: number; val: string; opacity: number; size: number }
    const hexFloats: HexFloat[] = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: -0.00015 - Math.random() * 0.0002,
      val: '0x' + Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, '0'),
      opacity: 0.06 + Math.random() * 0.08,
      size: Math.random() > 0.5 ? 9 : 8,
    }))

    const drawHexFloats = (W: number, H: number) => {
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      hexFloats.forEach(h => {
        h.y += h.vy
        if (h.y < -0.05) { h.y = 1.05; h.val = '0x' + Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, '0') }
        ctx.font = `${h.size}px ui-monospace, Consolas, monospace`
        ctx.fillStyle = `rgba(0,255,170,${h.opacity})`
        ctx.fillText(h.val, h.x * W, h.y * H)
      })
    }

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initNodes()
      initRain(canvas.width, canvas.height)
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const W = canvas.width
      const H = canvas.height
      t++

      ctx.clearRect(0, 0, W, H)

      // Background
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.35, 0, W * 0.5, H * 0.35, H)
      bg.addColorStop(0, '#020c1a')
      bg.addColorStop(1, '#00040f')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      // ── Animated background layers ──
      drawRain(W, H)
      drawScanlines(W, H)
      drawHexFloats(W, H)

      // Subtle grid (over background, under nodes)
      ctx.strokeStyle = 'rgba(0,180,255,0.03)'
      ctx.lineWidth = 1
      for (let x = 0; x < W; x += 56) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke() }
      for (let y = 0; y < H; y += 56) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke() }

      if (nodes.length === 0) { raf = requestAnimationFrame(draw); return }

      // Move nodes (gentle float, bounce off walls)
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy
        if (n.x < n.r + 20 || n.x > W - n.r - 20) n.vx *= -1
        if (n.y < n.r + 20 || n.y > H - n.r - 20) n.vy *= -1
      })

      // Spawn packets occasionally
      if (t % 28 === 0 && packets.length < 30) {
        const e = EDGES[Math.floor(Math.random() * EDGES.length)]
        packets.push({ from: e[0], to: e[1], progress: 0, speed: 0.012 + Math.random() * 0.016, color: nodes[e[0]].color })
      }

      // Draw edges
      EDGES.forEach(([a, b]) => {
        if (!nodes[a] || !nodes[b]) return
        const dx = nodes[b].x - nodes[a].x
        const dy = nodes[b].y - nodes[a].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const alpha = Math.max(0, 0.18 - dist / 3000)
        ctx.beginPath()
        ctx.moveTo(nodes[a].x, nodes[a].y)
        ctx.lineTo(nodes[b].x, nodes[b].y)
        ctx.strokeStyle = `rgba(0,180,255,${alpha})`
        ctx.lineWidth = 0.8
        ctx.stroke()
      })

      // Move & draw packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i]
        p.progress += p.speed
        if (p.progress >= 1) { packets.splice(i, 1); continue }

        const na = nodes[p.from]; const nb = nodes[p.to]
        if (!na || !nb) { packets.splice(i, 1); continue }
        const px = na.x + (nb.x - na.x) * p.progress
        const py = na.y + (nb.y - na.y) * p.progress

        // Packet trail
        const trailLen = 0.12
        const t0 = Math.max(0, p.progress - trailLen)
        const tx = na.x + (nb.x - na.x) * t0
        const ty = na.y + (nb.y - na.y) * t0
        const trailGrad = ctx.createLinearGradient(tx, ty, px, py)
        trailGrad.addColorStop(0, `${p.color}00`)
        trailGrad.addColorStop(1, `${p.color}cc`)
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(px, py)
        ctx.strokeStyle = trailGrad
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Packet dot
        ctx.beginPath()
        ctx.arc(px, py, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
      }

      // Draw nodes
      nodes.forEach((n, i) => {
        const pulse = 0.6 + 0.4 * Math.sin(t * 0.025 + n.pulseOffset)
        const glow = 0.4 + 0.6 * Math.sin(t * 0.018 + n.glowPhase)

        // Outer glow ring
        const grad = ctx.createRadialGradient(n.x, n.y, n.r * 0.5, n.x, n.y, n.r * 2.2)
        grad.addColorStop(0, `${n.color}${Math.round(glow * 40).toString(16).padStart(2,'0')}`)
        grad.addColorStop(1, `${n.color}00`)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 2.2, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()

        // Node body
        const bodyGrad = ctx.createRadialGradient(n.x - n.r * 0.3, n.y - n.r * 0.3, 1, n.x, n.y, n.r)
        bodyGrad.addColorStop(0, `${n.color}33`)
        bodyGrad.addColorStop(1, `${n.color}0a`)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = bodyGrad
        ctx.fill()

        // Node border
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.strokeStyle = `${n.color}${Math.round(pulse * 180).toString(16).padStart(2,'0')}`
        ctx.lineWidth = i < 4 ? 1.5 : 1
        ctx.stroke()

        // Label
        ctx.font = `${i < 4 ? 600 : 500} ${i < 4 ? 10 : 9}px ui-monospace, Consolas, monospace`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = n.color
        ctx.globalAlpha = 0.9
        ctx.fillText(n.label, n.x, n.y)
        ctx.globalAlpha = 1
      })

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} id="cosmic-canvas" />
}

/* ── App ── */
const STACK = ['React 19', 'TypeScript 6', 'Vite 8', 'Tailwind v4', 'Node.js', 'Claude Code']

function App() {
  return (
    <div id="app">
      <CosmicCanvas />

      <div id="overlay">
        {/* Top bar */}
        <header id="topbar">
          <div className="tb-left">
            <span className="tb-label">SYS://PORTFOLIO</span>
            <span className="tb-sep">|</span>
            <span className="tb-label dim">v1.0.0</span>
          </div>
          <div className="tb-right">
            <span className="tb-dot green" />
            <span className="tb-label dim">ONLINE</span>
          </div>
        </header>

        {/* Hero */}
        <section id="hero">
          <div id="hero-inner">
            <div className="hero-eyebrow">
              <span className="eyebrow-line" />
              DESARROLLADOR DE SOFTWARE
              <span className="eyebrow-line" />
            </div>
            <h1>
              José Alejandro<br />
              <span className="h1-glow">Fiengo Vega</span>
            </h1>
            <p className="hero-sub">
              Construyendo interfaces modernas con React y TypeScript.<br />
              FactorIT · WSL2 · Claude Code
            </p>
            <div className="hero-cta">
              <a href="mailto:jose.fiengo@factorit.com" className="btn-primary">
                Contactar
              </a>
              <a href="https://factorit.com" target="_blank" rel="noreferrer" className="btn-outline">
                FactorIT ↗
              </a>
            </div>
          </div>
        </section>

        {/* Stack strip */}
        <div id="stack-strip">
          {STACK.map(s => (
            <span key={s} className="stack-item">{s}</span>
          ))}
        </div>

        {/* Project card */}
        <section id="project">
          <div id="project-card">
            <div className="card-tag">PROYECTO_DESTACADO</div>
            <h2>fit-demo-memory</h2>
            <p>
              Demostración del sistema de memoria de Claude Code.
              Contexto persistente entre sesiones, prompts reutilizables
              y documentación viva en un proyecto React real.
            </p>
            <div className="card-tags">
              {['React 19', 'Vite 8', 'Tailwind v4', 'Claude Code'].map(t => (
                <span key={t} className="ctag">{t}</span>
              ))}
            </div>
            <div className="card-footer">
              <span className="cf-dot" />
              <span className="cf-label">Open source · 2026</span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="footer">
          <span className="tb-label dim">jose.fiengo@factorit.com</span>
          <span className="tb-label dim">© 2026</span>
        </footer>
      </div>
    </div>
  )
}

export default App
