import foto from './assets/foto.webp'
import { perfil, habilidades, formacao, experiencia, projetos, contatos } from './data'

const etiquetas = [
  { nome: 'React', pos: 'e1', atraso: '0s', icone: 'M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M12 12m-10 0a10 4 0 1 0 20 0a10 4 0 1 0-20 0M12 12m-10 0a10 4 60 1 0 20 0a10 4 60 1 0-20 0' },
  { nome: 'Web', pos: 'e2', atraso: '-1.2s', icone: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18' },
  { nome: 'SQL', pos: 'e3', atraso: '-2.4s', icone: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' },
  { nome: 'IA', pos: 'e4', atraso: '-3.6s', icone: 'M9 3h6v3h3v6h-3v3H9v-3H6V6h3zM12 9v0M3 9h3M18 9h3M9 21v-3M15 21v-3' },
]

const secoes = [
  ['sobre', 'Sobre'],
  ['experiencia', 'Experiência'],
  ['formacao', 'Formação'],
  ['projetos', 'Projetos'],
  ['contato', 'Contato'],
]

export default function App() {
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
