import { useEffect, useRef } from 'react'
import './App.css'

/* ── Canvas ── */
function TechCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let raf = 0
    let t = 0

    const NODE_TYPES = [
      { label: 'API',   color: '#00b4ff' },
      { label: 'DB',    color: '#00ffaa' },
      { label: 'CDN',   color: '#00b4ff' },
      { label: 'Auth',  color: '#a78bfa' },
      { label: 'Cache', color: '#00ffaa' },
      { label: 'Queue', color: '#fbbf24' },
      { label: 'Edge',  color: '#00b4ff' },
      { label: 'LLM',   color: '#a78bfa' },
      { label: 'CI/CD', color: '#fbbf24' },
      { label: 'DNS',   color: '#00b4ff' },
      { label: 'S3',    color: '#00ffaa' },
      { label: 'WS',    color: '#a78bfa' },
      { label: 'K8s',   color: '#fbbf24' },
      { label: 'VPC',   color: '#00b4ff' },
      { label: 'FN',    color: '#00ffaa' },
    ]

    type Node = { x:number; y:number; vx:number; vy:number; r:number; label:string; color:string; pulse:number; glow:number }
    type Packet = { from:number; to:number; progress:number; speed:number; color:string }

    let nodes: Node[] = []
    let packets: Packet[] = []

    const EDGES: [number,number][] = [
      [0,1],[0,2],[0,3],[0,6],[0,9],
      [1,4],[1,10],[3,7],[3,11],
      [2,6],[2,9],[4,7],[5,8],
      [6,14],[7,11],[8,12],[9,13],
      [10,4],[11,5],[12,0],[13,2],[14,3],
    ]

    type RainCol = { x:number; y:number; speed:number; chars:string[]; opacity:number }
    let rain: RainCol[] = []
    const GLYPHS = '01アイウエオカキクコサシスセタチツテトナニヌ∑∆Ω∏⌘{}[]<>/|#@$%'

    const init = () => {
      const W = canvas.offsetWidth || window.innerWidth
      const H = canvas.offsetHeight || window.innerHeight
      canvas.width  = W
      canvas.height = H

      nodes = NODE_TYPES.map((nt, i) => ({
        x: 60 + Math.random() * (W - 120),
        y: 60 + Math.random() * (H - 120),
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: i < 4 ? 20 : 14,
        label: nt.label, color: nt.color,
        pulse: Math.random() * Math.PI * 2,
        glow:  Math.random() * Math.PI * 2,
      }))
      packets = []

      rain = Array.from({ length: Math.floor(W / 20) }, (_, i) => ({
        x: i * 20 + 10,
        y: Math.random() * -H,
        speed: 0.5 + Math.random() * 1.0,
        chars: Array.from({ length: Math.floor(H / 16) + 2 }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
        opacity: 0.025 + Math.random() * 0.035,
      }))
    }

    const draw = () => {
      const W = canvas.width, H = canvas.height
      t++

      ctx.clearRect(0, 0, W, H)

      // bg
      const bg = ctx.createRadialGradient(W*.5, H*.4, 0, W*.5, H*.4, H)
      bg.addColorStop(0, '#020d1c')
      bg.addColorStop(1, '#00040f')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      // rain
      ctx.font = '11px ui-monospace,monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      rain.forEach(col => {
        col.y += col.speed
        if (col.y > H + 20) {
          col.y = -16 * col.chars.length
          col.chars = col.chars.map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
        }
        col.chars.forEach((ch, i) => {
          const cy = col.y + i * 16
          if (cy < -16 || cy > H) return
          const fade = Math.max(0, 1 - i / col.chars.length)
          const isHead = i === col.chars.length - 1
          ctx.fillStyle = isHead
            ? `rgba(160,230,255,${col.opacity * 7})`
            : `rgba(0,180,255,${col.opacity * fade})`
          ctx.fillText(ch, col.x, cy)
        })
      })

      // grid
      ctx.strokeStyle = 'rgba(0,180,255,0.028)'
      ctx.lineWidth = 1
      for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke() }
      for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke() }

      if (!nodes.length) { raf = requestAnimationFrame(draw); return }

      // move
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy
        if (n.x < n.r+16 || n.x > W-n.r-16) n.vx *= -1
        if (n.y < n.r+16 || n.y > H-n.r-16) n.vy *= -1
      })

      // packets
      if (t % 22 === 0 && packets.length < 28) {
        const e = EDGES[Math.floor(Math.random() * EDGES.length)]
        packets.push({ from:e[0], to:e[1], progress:0, speed:0.014+Math.random()*0.014, color:nodes[e[0]].color })
      }

      // edges
      EDGES.forEach(([a,b]) => {
        if (!nodes[a]||!nodes[b]) return
        const dx = nodes[b].x-nodes[a].x, dy = nodes[b].y-nodes[a].y
        const dist = Math.sqrt(dx*dx+dy*dy)
        const alpha = Math.max(0, 0.14 - dist/2800)
        ctx.beginPath()
        ctx.moveTo(nodes[a].x, nodes[a].y)
        ctx.lineTo(nodes[b].x, nodes[b].y)
        ctx.strokeStyle = `rgba(0,180,255,${alpha})`
        ctx.lineWidth = 0.7
        ctx.stroke()
      })

      // packets
      for (let i = packets.length-1; i >= 0; i--) {
        const p = packets[i]
        p.progress += p.speed
        if (p.progress >= 1) { packets.splice(i,1); continue }
        const na=nodes[p.from], nb=nodes[p.to]
        if (!na||!nb) { packets.splice(i,1); continue }
        const px=na.x+(nb.x-na.x)*p.progress, py=na.y+(nb.y-na.y)*p.progress
        const t0=Math.max(0,p.progress-0.1)
        const tx=na.x+(nb.x-na.x)*t0, ty=na.y+(nb.y-na.y)*t0
        const tg = ctx.createLinearGradient(tx,ty,px,py)
        tg.addColorStop(0, p.color+'00'); tg.addColorStop(1, p.color+'dd')
        ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(px,py)
        ctx.strokeStyle=tg; ctx.lineWidth=1.5; ctx.stroke()
        ctx.beginPath(); ctx.arc(px,py,2.5,0,Math.PI*2)
        ctx.fillStyle=p.color; ctx.fill()
      }

      // nodes
      nodes.forEach((n, i) => {
        const p = 0.6+0.4*Math.sin(t*0.022+n.pulse)
        const g = 0.4+0.6*Math.sin(t*0.016+n.glow)
        const glowGrad = ctx.createRadialGradient(n.x,n.y,n.r*.4,n.x,n.y,n.r*2.4)
        glowGrad.addColorStop(0, n.color+Math.round(g*38).toString(16).padStart(2,'0'))
        glowGrad.addColorStop(1, n.color+'00')
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r*2.4,0,Math.PI*2)
        ctx.fillStyle=glowGrad; ctx.fill()
        const bodyGrad = ctx.createRadialGradient(n.x-n.r*.3,n.y-n.r*.3,1,n.x,n.y,n.r)
        bodyGrad.addColorStop(0, n.color+'2e'); bodyGrad.addColorStop(1, n.color+'08')
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2)
        ctx.fillStyle=bodyGrad; ctx.fill()
        ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2)
        ctx.strokeStyle=n.color+Math.round(p*170).toString(16).padStart(2,'0')
        ctx.lineWidth=i<4?1.5:1; ctx.stroke()
        ctx.font=`${i<4?600:500} ${i<4?10:9}px ui-monospace,monospace`
        ctx.textAlign='center'; ctx.textBaseline='middle'
        ctx.fillStyle=n.color; ctx.globalAlpha=0.88
        ctx.fillText(n.label,n.x,n.y); ctx.globalAlpha=1
      })

      raf = requestAnimationFrame(draw)
    }

    requestAnimationFrame(() => { init(); raf = requestAnimationFrame(draw) })
    window.addEventListener('resize', init)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', init) }
  }, [])

  return <canvas ref={ref} id="tech-canvas" />
}

/* ── Data ── */
const STACK = [
  { label: 'React',      ver: '19' },
  { label: 'TypeScript', ver: '6'  },
  { label: 'Vite',       ver: '8'  },
  { label: 'Tailwind',   ver: 'v4' },
  { label: 'Node.js',    ver: 'LTS'},
  { label: 'Claude Code',ver: 'AI' },
]

/* ── App ── */
function App() {
  return (
    <div id="app">
      <TechCanvas />

      <div id="overlay">

        {/* ── Topbar ── */}
        <header id="topbar">
          <div className="tb-brand">
            <span className="tb-cursor" />
            <span className="tb-text">JAFV_PORTFOLIO</span>
          </div>
          <div className="tb-status">
            <span className="tb-dot" />
            <span className="tb-dim">ONLINE</span>
            <span className="tb-sep" />
            <span className="tb-dim">v1.0.0</span>
          </div>
        </header>

        {/* ── Body: two-column ── */}
        <div id="body">

          {/* Left panel */}
          <aside id="left-panel">
            <div id="profile">
              <p className="tag">// DESARROLLADOR DE SOFTWARE</p>
              <h1>
                José<br />
                Alejandro<br />
                <span className="name-accent">Fiengo Vega</span>
              </h1>
              <p className="role">
                <span className="role-at">@</span>FactorIT
              </p>
              <p className="bio">
                Interfaces modernas con React y TypeScript.
                Flujos de trabajo potenciados con Claude Code
                y memoria persistente entre sesiones.
              </p>
              <div id="cta-row">
                <a href="mailto:jose.fiengo@factorit.com" className="btn-primary">
                  <span>Contactar</span>
                  <span className="btn-arrow">→</span>
                </a>
                <a href="https://factorit.com" target="_blank" rel="noreferrer" className="btn-ghost">
                  FactorIT ↗
                </a>
              </div>
            </div>

            <div id="stack-grid">
              <p className="section-label">// STACK</p>
              <div className="grid-items">
                {STACK.map(s => (
                  <div key={s.label} className="stack-chip">
                    <span className="chip-label">{s.label}</span>
                    <span className="chip-ver">{s.ver}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Right panel */}
          <div id="right-panel">
            <div id="project-card">
              <div className="card-header">
                <div className="card-dots">
                  <span className="cd red" /><span className="cd yellow" /><span className="cd green" />
                </div>
                <span className="card-title">fit-demo-memory</span>
                <span className="card-badge">OPEN SOURCE</span>
              </div>
              <div className="card-body">
                <p className="card-desc">
                  Demostración del sistema de memoria de Claude Code.
                  Contexto persistente entre sesiones, prompts reutilizables
                  y documentación viva en un proyecto React real.
                </p>
                <div className="card-tags">
                  {['React 19','Vite 8','Tailwind v4','TypeScript','Claude Code'].map(t => (
                    <span key={t} className="ctag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="card-footer">
                <span className="cf-live" />
                <span className="cf-text">2026 · Open source</span>
              </div>
            </div>

            {/* Terminal widget */}
            <div id="terminal">
              <div className="term-bar">
                <span className="term-title">~/fit-demo-memory</span>
              </div>
              <div className="term-body">
                <div className="term-line">
                  <span className="t-prompt">$</span>
                  <span className="t-cmd"> cd src && npm run dev</span>
                </div>
                <div className="term-line">
                  <span className="t-out t-green">  ✓ VITE v8 ready</span>
                </div>
                <div className="term-line">
                  <span className="t-out t-blue">  → http://localhost:5173</span>
                </div>
                <div className="term-line">
                  <span className="t-prompt">$</span>
                  <span className="t-cmd"> git log --oneline -3</span>
                </div>
                <div className="term-line">
                  <span className="t-out t-dim">  3e79fc0 docs(memory): update state</span>
                </div>
                <div className="term-line">
                  <span className="t-out t-dim">  9f6e4e1 docs(readme): trim to essentials</span>
                </div>
                <div className="term-line">
                  <span className="t-prompt">$</span>
                  <span className="t-cursor-blink">▋</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <footer id="footer">
          <span className="tb-dim">jose.fiengo@factorit.com</span>
          <span className="tb-dim">WSL2 · VS Code · Claude Code</span>
          <span className="tb-dim">© 2026</span>
        </footer>

      </div>
    </div>
  )
}

export default App
