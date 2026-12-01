# LinkX Linux — Estrutura e criação do projeto (passo a passo)

Este documento descreve como criar o site **LinkX Linux** do zero, manualmente, apenas com terminal e editor de código.

- **Stack:** Vite + React + CSS puro (sem framework de CSS)
- **Repositório:** https://github.com/amaurysimoes/LinkxLinux

---

## 1. Pré-requisitos

| Ferramenta | Versão usada | Verificar |
|---|---|---|
| Node.js | 20.19 ou superior | `node -v` |
| npm | 9 ou superior | `npm -v` |
| Git | qualquer recente | `git --version` |
| Editor | VS Code (recomendado) | — |

Instalação no Debian/Ubuntu (se faltar algo):

```bash
sudo apt update
sudo apt install -y git curl
# Node.js 20 via NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

---

## 2. Estrutura final de pastas

```
Linkx_Linux-site/
├── DocumentacaoTecnica/        # documentação do projeto
│   ├── EstruturaProjeto.md
│   └── UploadGit_DownloadGit.md
├── img/                        # arquivos originais (fonte) de imagem e vídeo
│   ├── Linkx_ahs.mp4
│   ├── linkx_linux.png
│   └── ...
├── public/                     # arquivos servidos como estão (sem processamento)
│   ├── favicon.svg
│   └── media/
│       ├── Linkx_ahs.mp4       # vídeo da intro
│       └── linkx_linux.png     # imagem de fundo
├── src/
│   ├── main.jsx                # ponto de entrada do React
│   ├── App.jsx                 # toda a página (componentes)
│   └── index.css               # todo o estilo
├── index.html                  # HTML base (título, fontes, favicon)
├── package.json                # dependências e scripts
├── vite.config.js              # configuração do Vite (base do GitHub Pages)
├── .github/workflows/deploy.yml # publicação automática no GitHub Pages
├── .gitignore
└── README.md
```

> **Por que `public/media`?** Arquivos em `public/` são copiados sem alteração para o build e acessados pela raiz do site (ex.: `/media/Linkx_ahs.mp4`). Ideal para vídeos e imagens grandes.

---

## 3. Criar o projeto com Vite

```bash
mkdir -p ~/Dev_AHS
cd ~/Dev_AHS

# Cria o esqueleto React (responda às perguntas, se houver: React → JavaScript)
npm create vite@latest Linkx_Linux-site -- --template react

cd Linkx_Linux-site
npm install
```

Limpe os arquivos de exemplo que o Vite cria e que não serão usados:

```bash
rm -f src/App.css
rm -rf src/assets
rm -f public/vite.svg public/icons.svg
```

No `package.json`, troque o nome do projeto:

```json
"name": "linkx-linux-site",
```

---

## 4. Adicionar imagem de fundo e vídeo

Coloque os arquivos originais em `img/` e copie para `public/media/`:

```bash
mkdir -p img public/media
# (copie linkx_linux.png e Linkx_ahs.mp4 para a pasta img/)
cp img/linkx_linux.png img/Linkx_ahs.mp4 public/media/
```

---

## 5. Arquivo `index.html`

Define idioma, título, descrição e carrega as fontes do Google Fonts (Bebas Neue para títulos, Inter para texto, JetBrains Mono para o "terminal").

```html
<!doctype html>
<!-- By: Amaury -->
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="LinkX Linux — distribuição Linux discreta, rápida e segura." />
    <title>LinkX Linux</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 6. Favicon — `public/favicon.svg`

Um "X" laranja sobre fundo escuro:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0b0b0c"/><path d="M14 14h10l8 13 8-13h10L37 32l13 18H40l-8-12-8 12H14l13-18z" fill="#f5a524"/></svg>
```

---

## 7. Ponto de entrada — `src/main.jsx`

Normalmente já vem pronto do Vite. Confira se está assim:

```jsx
// By: Amaury

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

---

## 8. Página — `src/App.jsx`

Contém:

- **`VERSION`**: número da versão, data e base (Debian 13.8.0). Altere aqui para atualizar o site.
- **`DOWNLOAD_URL`**: link da ISO. Troque pelo link real.
- **`DOWNLOAD_ENABLED`**: liga/desliga o download. Com `false`, os botões ficam cinza e aparece o aviso "Em breve". Troque para `true` para reativar.
- **`FEATURES`** e **`RELEASES`**: textos das seções Recursos e Versões.
- **`VideoIntro`**: janela estilo terminal que abre automaticamente com o vídeo. Começa **sem som** (navegadores só permitem autoplay mudo), fecha com ✕, "Pular intro", tecla **Esc** ou ao terminar o vídeo.
- **`App`**: menu, hero (título + botões), terminal, Recursos, Versões e rodapé.

```jsx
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
```

---

## 9. Estilo — `src/index.css`

Pontos principais:

- **Variáveis de cor** em `:root`: fundo quase preto e destaque laranja `#f5a524` (cor do bico do pinguim).
- **`.bg`**: imagem de fundo fixa, escurecida à esquerda com gradiente para o texto ficar legível.
- **`.grain`**: textura de "granulado" em SVG por cima, para o clima noir.
- **`.intro`**: modal do vídeo com animação de zoom.
- **Responsivo**: abaixo de 720px o menu esconde os links e o fundo escurece mais.
- **`prefers-reduced-motion`**: desativa animações para quem pediu isso no sistema.

```css
/* By: Amaury */

:root {
  --bg: #070708;
  --surface: rgba(18, 18, 20, 0.72);
  --border: rgba(255, 255, 255, 0.08);
  --text: #e9e6e1;
  --muted: #8d8a86;
  --accent: #f5a524;
  --accent-2: #ffcf5c;
  --radius: 14px;
  color-scheme: dark;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  min-height: 100vh;
  overflow-x: hidden;
}

a { color: inherit; text-decoration: none; }
.accent { color: var(--accent); }
.muted { color: var(--muted); }

.bg {
  position: fixed;
  inset: 0;
  z-index: -2;
  background:
    linear-gradient(90deg, rgba(7,7,8,0.92) 0%, rgba(7,7,8,0.55) 45%, rgba(7,7,8,0) 75%),
    linear-gradient(180deg, rgba(7,7,8,0) 60%, rgba(7,7,8,0.95) 100%),
    url('/media/linkx_linux.png') right center / cover no-repeat;
}
.grain {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.06;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px clamp(20px, 6vw, 80px);
  backdrop-filter: blur(10px);
  background: linear-gradient(180deg, rgba(7,7,8,0.85), rgba(7,7,8,0.3));
  border-bottom: 1px solid var(--border);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.7rem;
  letter-spacing: 1.5px;
}
.brand__mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--accent);
  color: #111;
  font-size: 1.4rem;
}
.nav__links { display: flex; align-items: center; gap: 26px; font-size: 0.95rem; }
.nav__links a:not(.btn) { color: var(--muted); transition: color .2s; }
.nav__links a:not(.btn):hover { color: var(--text); }

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: 10px;
  font: 600 1rem 'Inter', sans-serif;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform .15s, box-shadow .2s, background .2s;
}
.btn small { font-weight: 400; opacity: .7; font-size: .8rem; }
.btn--sm { padding: 8px 16px; font-size: .9rem; }
.btn--primary {
  background: var(--accent);
  color: #111;
  box-shadow: 0 0 0 rgba(245,165,36,0);
}
.btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(245,165,36,0.35);
}
.btn--ghost {
  background: rgba(255,255,255,0.04);
  color: var(--text);
  border-color: var(--border);
}
.btn--ghost:hover { background: rgba(255,255,255,0.09); }
.btn--disabled,
.btn--disabled:hover {
  background: #3a3a3d;
  color: #8d8a86;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

main { padding: 0 clamp(20px, 6vw, 80px); }

.hero {
  min-height: calc(100vh - 72px);
  max-width: 680px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 26px;
  padding: 60px 0;
  animation: rise .9s ease-out both;
}
.badge {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border: 1px solid rgba(245,165,36,0.35);
  border-radius: 999px;
  background: rgba(245,165,36,0.08);
  color: var(--accent-2);
  font-size: .85rem;
}
.badge__pulse {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 0 rgba(245,165,36,.7);
  animation: pulse 2s infinite;
}
.hero__title {
  font-family: 'Bebas Neue', sans-serif;
  font-weight: 400;
  font-size: clamp(4rem, 12vw, 9rem);
  line-height: .9;
  letter-spacing: 3px;
  text-shadow: 0 10px 40px rgba(0,0,0,.8);
}
.hero__title .accent { text-shadow: 0 0 40px rgba(245,165,36,.35); }
.hero__lead { font-size: 1.15rem; color: #bdb8b1; max-width: 520px; }
.hero__cta { display: flex; flex-wrap: wrap; gap: 14px; }
.hero__soon {
  margin-top: -12px;
  color: var(--accent-2);
  font-size: .85rem;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.terminal {
  font-family: 'JetBrains Mono', monospace;
  font-size: .9rem;
  padding: 16px 20px;
  max-width: 520px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  backdrop-filter: blur(6px);
}
.prompt { color: var(--accent); margin-right: 6px; }
.cursor {
  display: inline-block;
  width: 9px; height: 1.1em;
  vertical-align: text-bottom;
  background: var(--accent);
  animation: blink 1s steps(1) infinite;
}

.section { padding: 80px 0; max-width: 1100px; }
.section__title {
  font-family: 'Bebas Neue', sans-serif;
  font-weight: 400;
  font-size: 2.8rem;
  letter-spacing: 2px;
  margin-bottom: 32px;
}
.section__title::after {
  content: '';
  display: block;
  width: 60px; height: 3px;
  margin-top: 6px;
  background: var(--accent);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
.card {
  padding: 28px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  backdrop-filter: blur(8px);
  transition: border-color .2s, transform .2s;
}
.card:hover { border-color: rgba(245,165,36,.45); transform: translateY(-4px); }
.card__icon { color: var(--accent); font-size: 1.3rem; }
.card h3 { margin: 10px 0 8px; font-size: 1.15rem; }
.card p { color: var(--muted); font-size: .95rem; }

.releases { list-style: none; display: grid; gap: 14px; max-width: 760px; }
.release {
  display: flex;
  gap: 24px;
  padding: 20px 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 3px solid var(--border);
  border-radius: var(--radius);
  backdrop-filter: blur(8px);
}
.release--current { border-left-color: var(--accent); }
.release__ver {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  font-size: 1.2rem;
  min-width: 90px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.release__body p { color: var(--muted); font-size: .95rem; margin-top: 4px; }
.release__body .release__iso { color: var(--accent-2); font-size: .85rem; }
.tag {
  align-self: flex-start;
  font-size: .7rem;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--accent);
  color: #111;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.footer {
  padding: 40px clamp(20px, 6vw, 80px);
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: .85rem;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.footer__by {
  font-size: .75rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  opacity: .6;
  transition: opacity .2s;
}
.footer__by:hover { opacity: 1; }
.footer__by strong { color: var(--accent); font-weight: 600; }
.footer__sep { margin: 0 8px; }
.footer__link {
  text-transform: none;
  letter-spacing: .5px;
  border-bottom: 1px solid transparent;
  transition: color .2s, border-color .2s;
}
.footer__link:hover { color: var(--accent); border-bottom-color: var(--accent); }

.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0,0,0,.78);
  backdrop-filter: blur(6px);
  animation: fade .4s ease-out both;
}
.intro__window {
  width: min(720px, 100%);
  background: #0e0e10;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(0,0,0,.8), 0 0 60px rgba(245,165,36,.12);
  animation: zoom .5s cubic-bezier(.2,.9,.3,1.2) both;
}
.intro__bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: #17171a;
  border-bottom: 1px solid var(--border);
}
.dot { width: 12px; height: 12px; border-radius: 50%; }
.dot--red { background: #ff5f57; cursor: pointer; }
.dot--yellow { background: #febc2e; }
.dot--green { background: #28c840; }
.intro__title {
  flex: 1;
  text-align: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: .8rem;
  color: var(--muted);
}
.intro__close {
  background: none;
  border: none;
  color: var(--muted);
  cursor: pointer;
  font-size: 1rem;
}
.intro__close:hover { color: var(--text); }
.intro__video { display: block; width: 100%; max-height: 70vh; background: #000; }
.intro__controls {
  display: flex;
  justify-content: space-between;
  padding: 12px 14px;
  background: #17171a;
}

@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes zoom { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: none; } }
@keyframes blink { 50% { opacity: 0; } }
@keyframes pulse {
  70% { box-shadow: 0 0 0 10px rgba(245,165,36,0); }
  100% { box-shadow: 0 0 0 0 rgba(245,165,36,0); }
}

@media (max-width: 720px) {
  .nav__links a:not(.btn) { display: none; }
  .bg {
    background:
      linear-gradient(180deg, rgba(7,7,8,0.6) 0%, rgba(7,7,8,0.92) 70%),
      url('/media/linkx_linux.png') 85% center / cover no-repeat;
  }
  .release { flex-direction: column; gap: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

---

## 9.1 Configuração do Vite — `vite.config.js`

Na Cloudflare o site fica na raiz do domínio (`base: '/'`). No GitHub Pages ele fica em `/LinkxLinux/`, e o workflow passa isso no build com `npm run build -- --base=/LinkxLinux/`:

```js
// By: Amaury

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/',
})
```

> Por isso o vídeo em `App.jsx` usa `import.meta.env.BASE_URL` e não `/media/...` direto.

---

## 10. Rodar em desenvolvimento

```bash
npm run dev
```

Abra o endereço mostrado (normalmente http://localhost:5173/LinkxLinux/). Ao salvar qualquer arquivo, a página atualiza sozinha.

---

## 11. Gerar a versão de produção

```bash
npm run build     # gera a pasta dist/
npm run preview   # testa o build localmente
```

O conteúdo de `dist/` é o site pronto para hospedar (GitHub Pages, Netlify, Vercel, servidor próprio etc.).

---

## 12. Personalizações rápidas

| O que mudar | Onde |
|---|---|
| Link de download da ISO | `DOWNLOAD_URL` em `src/App.jsx` |
| Versão, data, base Debian | `VERSION` em `src/App.jsx` |
| Textos de recursos | `FEATURES` em `src/App.jsx` |
| Histórico de versões | `RELEASES` em `src/App.jsx` |
| Cor de destaque | `--accent` em `src/index.css` |
| Imagem de fundo | `public/media/linkx_linux.png` |
| Vídeo da intro | `public/media/Linkx_ahs.mp4` |
| Rodapé ("By: Amaury") | final de `src/App.jsx` |

---

## 13. Enviar para o GitHub e publicar no GitHub Pages

Veja o procedimento (incluindo o workflow `.github/workflows/deploy.yml`) em [UploadGit_DownloadGit.md](UploadGit_DownloadGit.md).

---
By: Amaury
