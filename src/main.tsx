import { StrictMode, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import { buscar, negocios } from './data'
import { paginas } from './pages/Paginas'
import './estilo.css'

function App() {
  const n = buscar(location.pathname)
  if (!n) return <main className="inicio">
    <h1>{location.pathname === '/' ? 'Uma página para o seu negócio' : 'Página não encontrada'}</h1>
    <p>Demonstrações com negócios fictícios.</p>
    <nav>{negocios.map(x => <a key={x.slug} href={`/${x.slug}`} style={{ background: x.cores.fundo, color: x.cores.texto }}>
      <strong>{x.nome}</strong><span>Ver demonstração</span></a>)}</nav>
  </main>
  document.title = n.seo.titulo
  const Pagina = paginas[n.slug], c = n.cores
  return <div className={`pagina ${n.slug}`} style={{ '--fundo': c.fundo, '--texto': c.texto, '--destaque': c.destaque, '--sobre': c.sobreDestaque, '--apoio': c.apoio } as CSSProperties}>
    <p className="demo">Demonstração: negócio fictício</p><Pagina n={n} />
  </div>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
