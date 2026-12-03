import { useLayoutEffect } from 'react'
import foto from './assets/foto.webp'
import { perfil, habilidades, formacao, experiencia, projetos, contatos } from './data'

const etiquetas = [
  { nome: 'React', pos: 'e1', atraso: '0s', icone: 'M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M12 12m-10 0a10 4 0 1 0 20 0a10 4 0 1 0-20 0M12 12m-10 0a10 4 60 1 0 20 0a10 4 60 1 0-20 0' },
  { nome: 'Web', pos: 'e2', atraso: '-1.2s', icone: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18' },
  { nome: 'SQL', pos: 'e3', atraso: '-2.4s', icone: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' },
  { nome: 'IA', pos: 'e4', atraso: '-3.6s', icone: 'M9 3h6v3h3v6h-3v3H9v-3H6V6h3zM12 9v0M3 9h3M18 9h3M9 21v-3M15 21v-3' },
]

const ic = {
  code: 'M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14',
  db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  globe: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  wind: 'M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7',
  phone: 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  bolt: 'M13 3L5 13h6l-1 8 8-10h-6z',
  react: 'M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M12 12m-10 0a10 4 0 1 0 20 0a10 4 0 1 0-20 0M12 12m-10 0a10 4 60 1 0 20 0a10 4 60 1 0-20 0',
  ai: 'M9 3h6v3h3v6h-3v3H9v-3H6V6h3zM3 9h3M18 9h3M9 21v-3M15 21v-3',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  git: 'M6 3v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9c0 6-12 3-12 6',
}
const tecnologias = [
  [
    ['JavaScript', ic.code], ['TypeScript', ic.code], ['React', ic.react], ['TanStack', ic.layers],
    ['Tailwind CSS', ic.wind], ['React Native', ic.phone], ['Vite', ic.bolt],
  ],
  [
    ['SQL', ic.db], ['PostgreSQL', ic.db], ['Supabase', ic.bolt], ['HTML & CSS', ic.globe],
    ['Git', ic.git], ['Inteligência Artificial', ic.ai], ['Banco de Dados', ic.db],
  ],
]

const secoes = [
  ['sobre', 'Sobre'],
  ['experiencia', 'Experiência'],
  ['formacao', 'Formação'],
  ['projetos', 'Projetos'],
  ['contato', 'Contato'],
]

const alvos = 'h2, .sobre > *, .sobre p, .chips li, .card, .contatos li, .botoes .btn'

export default function App() {
  useLayoutEffect(() => {
    const els = [...document.querySelectorAll(alvos)].filter((el) => !el.closest('.hero'))
    els.forEach((el) => {
      const irmaos = el.parentElement ? [...el.parentElement.children] : []
      el.style.setProperty('--i', Math.min(irmaos.indexOf(el), 8))
      el.classList.add('revelar')
    })
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('visivel')
          io.unobserve(en.target)
        }
      })
    }, { threshold: 0.12 })
    els.forEach((el) => io.observe(el))

    // brilho que segue o mouse nos cards
    const mover = (e) => {
      const card = e.target.closest?.('.card')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('mousemove', mover)
    return () => { io.disconnect(); document.removeEventListener('mousemove', mover) }
  }, [])

  return (
    <>
      <header className="nav">
        <a href="#topo" className="logo">RAS<span>.</span></a>
        <nav>
          {secoes.map(([id, nome]) => (
            <a key={id} href={`#${id}`}>{nome}</a>
          ))}
        </nav>
      </header>

      <main>
        <section id="topo" className="hero">
          <div className="orbita">
            <div className="anel" aria-hidden="true" />
            <img className="foto" src={foto} alt="Foto de Robson Alves dos Santos" width="320" height="320" />
            {etiquetas.map((e) => (
              <span key={e.nome} className={`etiqueta ${e.pos}`} style={{ animationDelay: e.atraso }}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={e.icone} />
                </svg>
                {e.nome}
              </span>
            ))}
          </div>
          <div className="hero-texto">
          <p className="eyebrow">Olá, eu sou</p>
          <h1>{perfil.nome}</h1>
          <p className="titulo">{perfil.titulo}</p>
          <p className="resumo">{perfil.resumo}</p>
          <div className="botoes">
            <a className="btn primario" href="#projetos">Ver projetos</a>
            <a className="btn" href="#contato">Fale comigo</a>
          </div>
          </div>
        </section>

        <div className="marquee-bloco" aria-label="Tecnologias">
          {tecnologias.map((linha, i) => (
            <div key={i} className={`marquee ${i % 2 ? 'inversa' : ''}`}>
              <div className="marquee-trilho">
                {[0, 1].map((c) => (
                  <ul key={c} className="marquee-lista" aria-hidden={c === 1 ? 'true' : undefined}>
                    {linha.map(([nome, d]) => (
                      <li key={nome} className="tech">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
                        {nome}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>

        <section id="sobre">
          <h2>Sobre mim</h2>
          <div className="sobre">
            <div>
              {perfil.bio.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <ul className="chips">
              {habilidades.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
        </section>

        <section id="experiencia">
          <h2>Experiência</h2>
          <div className="timeline">
            {experiencia.map((e) => (
              <article key={e.cargo} className="card">
                <h3>{e.cargo}</h3>
                <p className="sub">{e.local} · {e.periodo}</p>
                <p>{e.descricao}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="formacao">
          <h2>Formação</h2>
          <div className="grid">
            {formacao.map((f) => (
              <article key={f.titulo} className="card">
                <h3>{f.titulo}</h3>
                <p className="sub">{f.detalhe}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projetos">
          <h2>Projetos</h2>
          <div className="grid">
            {projetos.map((p) => (
              <a key={p.nome} href={p.link} className="card projeto">
                <h3>{p.nome}</h3>
                <p>{p.descricao}</p>
                <ul className="chips pequeno">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </a>
            ))}
          </div>
        </section>

        <section id="contato">
          <h2>Contato</h2>
          <ul className="contatos">
            {contatos.map((c) => (
              <li key={c.rotulo}>
                <span>{c.rotulo}</span>
                <a href={c.href} target="_blank" rel="noreferrer">{c.valor}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {perfil.nome}</footer>
    </>
  )
}
