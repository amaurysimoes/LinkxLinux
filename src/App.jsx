// By: Amaury

import { useEffect, useRef, useState } from 'react'

const VERSION = {
  number: '1.0',
  date: '28/11/2026',
  base: 'Debian 13.8.0',
}

const DOWNLOAD_URL = 'https://example.com/linkx-linux-1.0-amd64.iso'

// Temporariamente desabilitado: troque para true para reativar o download
const DOWNLOAD_ENABLED = false

const FEATURES = [
  {
    icon: '◆',
    title: 'Discreto por padrão',
    text: 'Firewall ativo, telemetria zero e criptografia de disco já na instalação.',
  },
  {
    icon: '▲',
    title: 'Leve e rápido',
    text: 'Boot em segundos e baixo consumo de memória, até em hardware antigo.',
  },
  {
    icon: '■',
    title: 'Pronto para devs',
    text: 'Terminal afiado, git, containers e as principais linguagens a um comando.',
  },
]

const RELEASES = [
  { version: '1.0', date: 'nov 2026', notes: 'Em breve...' },
  { version: '0.9', date: 'set 2026', notes: 'Desenvolvendo integrações MCP.', iso: 'Em breve .iso disponível' },
  { version: '0.8', date: 'jul 2026', notes: 'Desenvolvendo recursos de acessibilidade.', iso: 'Em breve .iso disponível' },
]

function DownloadButton({ className, children }) {
  if (!DOWNLOAD_ENABLED) {
    return (
      <span className={`${className} btn--disabled`} aria-disabled="true" title="Em breve">
        {children}
      </span>
    )
  }
  return (
    <a className={className} href={DOWNLOAD_URL} download>
      {children}
    </a>
  )
}

function VideoIntro({ onClose }) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    videoRef.current?.play().catch(() => {})
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted) v.play().catch(() => {})
  }

  return (
    <div className="intro" role="dialog" aria-label="Vídeo de apresentação do LinkX Linux">
      <div className="intro__window">
        <div className="intro__bar">
          <span className="dot dot--red" onClick={onClose} title="Fechar" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
          <span className="intro__title">linkx@linux: ~/intro.mp4</span>
          <button className="intro__close" onClick={onClose} aria-label="Fechar vídeo">✕</button>
        </div>
        <video
          ref={videoRef}
          className="intro__video"
          src={`${import.meta.env.BASE_URL}media/Linkx_ahs.mp4`}
          autoPlay
          muted
          playsInline
          onEnded={onClose}
        />
        <div className="intro__controls">
          <button className="btn btn--ghost btn--sm" onClick={toggleSound}>
            {muted ? '🔇 Ativar som' : '🔊 Silenciar'}
          </button>
          <button className="btn btn--primary btn--sm" onClick={onClose}>
            Pular intro →
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <>
      <div className="bg" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      {showIntro && <VideoIntro onClose={() => setShowIntro(false)} />}

      <header className="nav">
        <a className="brand" href="#">
          <span className="brand__mark">X</span>
          LinkX <span className="accent">Linux</span>
        </a>
        <nav className="nav__links">
          <a href="#recursos">Recursos</a>
          <a href="#versoes">Versões</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowIntro(true) }}>Intro</a>
          <DownloadButton className="btn btn--primary btn--sm">Download</DownloadButton>
        </nav>
      </header>

      <main>
        <section className="hero">
          <span className="badge">
            <span className="badge__pulse" /> v{VERSION.number} {DOWNLOAD_ENABLED ? 'disponível' : 'em breve'}
          </span>
          <h1 className="hero__title">
            LinkX <span className="accent">Linux</span>
          </h1>
          <p className="hero__lead">
            O sistema operacional feito para integração e conectividade
            entre hardware e software.
          </p>
          <div className="hero__cta" id="download">
            <DownloadButton className="btn btn--primary">
              ⬇ Baixar LinkX {VERSION.number} <small>ISO · 64-bit</small>
            </DownloadButton>
            <button className="btn btn--ghost" onClick={() => setShowIntro(true)}>
              ▶ Assistir intro
            </button>
          </div>
          {!DOWNLOAD_ENABLED && <p className="hero__soon">Em breve</p>}

          <div className="terminal">
            <div><span className="prompt">$</span> uname -a</div>
            <div className="muted">LinkX {VERSION.number} · {VERSION.base} · x86_64</div>
            <div><span className="prompt">$</span> <span className="cursor" /></div>
          </div>
        </section>

        <section className="section" id="recursos">
          <h2 className="section__title">Recursos</h2>
          <div className="cards">
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <span className="card__icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="versoes">
          <h2 className="section__title">Versões</h2>
          <ul className="releases">
            {RELEASES.map((r, i) => (
              <li className={`release ${i === 0 ? 'release--current' : ''}`} key={r.version}>
                <div className="release__ver">
                  v{r.version}
                  {i === 0 && <span className="tag">atual</span>}
                </div>
                <div className="release__body">
                  <span className="muted">{r.date}</span>
                  <p>{r.notes}</p>
                  {r.iso && <p className="release__iso">{r.iso}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 LinkX Linux · Software livre · Lançado em {VERSION.date}</span>
        <span className="footer__by">
          By: <strong>Amaury</strong>
          <span className="footer__sep">·</span>
          <a
            className="footer__link"
            href="https://amaurydesenvolvedor.com.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            amaurydesenvolvedor.com.br ↗
          </a>
        </span>
      </footer>
    </>
  )
}
