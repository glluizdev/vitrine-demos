import { Agendamento } from '../components/Agendamento'
import { Final, Galeria, Horario } from '../components/Blocos'
import { Contato } from '../components/Contato'
import type { Negocio, Slug } from '../data/types'

type P = { n: Negocio }
const Lista = ({ n, className }: P & { className: string }) =>
  <ul className={className}>{n.servicos.map(s => <li key={s.nome}><h3>{s.nome}</h3><p>{s.texto}</p></li>)}</ul>
const Topo = ({ n }: P) => <header><p className="marca">{n.nome}</p><h1>{n.chamada}</h1><p className="intro">{n.intro}</p><Contato n={n} /></header>

const Barbearia = ({ n }: P) => <>
  <Topo n={n} /><div className="listra" aria-hidden="true" />
  <main><section><h2>Serviços</h2><Lista n={n} className="quadro" /></section>
    <Agendamento n={n} />
    <section><h2>Cortes</h2><Galeria itens={n.galeria} /></section><Horario n={n} /><Final n={n} /></main>
</>
const Odontologia = ({ n }: P) => <>
  <Topo n={n} />
  <main><section><h2>Especialidades</h2><Lista n={n} className="cartoes" /></section>
    <Agendamento n={n} />
    <section className="faixa"><h2>A clínica</h2><p>{n.sobre}</p></section>
    <section><h2>Dúvidas frequentes</h2>{n.duvidas?.map(d => <details key={d.nome}><summary>{d.nome}</summary><p>{d.texto}</p></details>)}</section>
    <Horario n={n} /><Final n={n} /></main>
</>
const Fisioterapia = ({ n }: P) => <>
  <Topo n={n} />
  <main><section><h2>Como atendemos</h2><Lista n={n} className="trilho" /></section>
    <Agendamento n={n} />
    <section><h2>O espaço</h2><p>{n.sobre}</p><Galeria itens={n.galeria} /></section><Horario n={n} /><Final n={n} /></main>
</>
const Salao = ({ n }: P) => <>
  <Topo n={n} />
  <main><section><h2>Trabalhos</h2><Galeria itens={n.galeria} /></section>
    <section><h2>Serviços</h2><Lista n={n} className="menu" /></section>
    <Agendamento n={n} />
    <Horario n={n} /><Final n={n} /></main>
</>
export const paginas: Record<Slug, (p: P) => React.JSX.Element> = { barbearia: Barbearia, odontologia: Odontologia, fisioterapia: Fisioterapia, salao: Salao }
