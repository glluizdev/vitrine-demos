import type { Imagem, Negocio } from '../data/types'
import { Contato } from './Contato'

const formas = [
  'M20 110Q20 30 80 30t60 80Z', 'M30 110V50l50-30 50 30v60Z',
  'M20 80a30 30 0 1 1 40-30 30 30 0 1 1 50 10 30 30 0 1 1 0 50Z', 'M25 40h110L80 110Z', 'M60 20h40v70a20 20 0 0 1-40 0Z',
]
export function Galeria({ itens }: { itens: Imagem[] }) {
  return <div className="galeria">{itens.map((g, i) => <figure key={g.legenda}>
    {g.src ? <img src={g.src} alt={g.legenda} loading="lazy" /> :
      <svg viewBox="0 0 160 120" aria-hidden="true"><circle cx={40 + i * 20} cy="40" r="28" opacity=".35" /><path d={formas[i % formas.length]} /></svg>}
    <figcaption>{g.legenda}{!g.src && <small> (ilustração)</small>}</figcaption>
  </figure>)}</div>
}
export const Horario = ({ n }: { n: Negocio }) => <section>
  <h2>Horário e endereço</h2>
  <dl>{n.horarios.map(h => <div key={h.dias}><dt>{h.dias}</dt><dd>{h.horas}</dd></div>)}</dl>
  <address>{n.endereco}</address>
</section>
export const Final = ({ n }: { n: Negocio }) => <>
  <section className="final"><h2>Fale com a gente</h2><Contato n={n} /></section>
  <footer>{n.nome} é um negócio fictício. <a href="/">Ver outras demonstrações</a></footer>
</>
