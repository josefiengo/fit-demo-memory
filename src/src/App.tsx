import './App.css'

function App() {
  return (
    <>
      <section id="center">
        <div className="avatar">JF</div>
        <div>
          <h1>José Alejandro Fiengo Vega</h1>
          <p className="tagline">
            Desarrollador en <a href="https://factorit.com" target="_blank" rel="noreferrer">FactorIT</a>
          </p>
        </div>
        <div className="chips">
          <span className="chip">React</span>
          <span className="chip">TypeScript</span>
          <span className="chip">Vite</span>
          <span className="chip">Tailwind CSS</span>
          <span className="chip">WSL2</span>
          <span className="chip">VS Code</span>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="projects">
        <div className="project-card">
          <h2>fit-demo-memory</h2>
          <p>Demostración del sistema de memoria de Claude Code. Explora cómo mantener contexto persistente entre sesiones, documentación viva y prompts reutilizables en un proyecto real.</p>
          <div className="stack-tags">
            <span>React 19</span>
            <span>Vite 8</span>
            <span>Tailwind v4</span>
            <span>Claude Code</span>
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
