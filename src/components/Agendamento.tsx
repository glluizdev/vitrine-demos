import { useState } from 'react'
import { HORARIOS_EXEMPLO, mensagemAgendamento, proximosDias } from '../agenda'
import { WHATSAPP_TESTE } from '../config'
import type { Negocio } from '../data/types'
import { Contato } from './Contato'

function Opcoes({ titulo, nome, itens, valor, escolher }: { titulo: string; nome: string; itens: string[]; valor: string; escolher: (v: string) => void }) {
  return <fieldset><legend>{titulo}</legend>
    {itens.map(i => <label key={i}><input type="radio" name={nome} checked={valor === i} onChange={() => escolher(i)} /><span>{i}</span></label>)}
  </fieldset>
}

export function Agendamento({ n }: { n: Negocio }) {
  const [dias] = useState(() => proximosDias(new Date(), 6, n.agenda?.semSabado))
  const [servico, setServico] = useState('')
  const [dia, setDia] = useState('')
  const [hora, setHora] = useState('')
  const rotulo = 'Solicitar agendamento pelo WhatsApp'
  return <section className="agendar" id="agendar">
    <h2>Agendamento de exemplo</h2>
    <p>Demonstração: os horários são fictícios e nenhuma reserva é feita.</p>
    <Opcoes titulo="Serviço" nome="servico" itens={n.agenda?.servicos ?? n.servicos.map(s => s.nome)} valor={servico} escolher={setServico} />
    <Opcoes titulo="Dia" nome="dia" itens={dias} valor={dia} escolher={setDia} />
    <Opcoes titulo="Horário" nome="hora" itens={n.agenda?.horarios ?? HORARIOS_EXEMPLO} valor={hora} escolher={setHora} />
    {servico && dia && hora
      ? <Contato n={n} rotulo={rotulo} numero={WHATSAPP_TESTE} mensagem={mensagemAgendamento(servico, dia, hora)} />
      : <><button className="botao" disabled>{rotulo}</button><p>Escolha serviço, dia e horário para continuar.</p></>}
  </section>
}
