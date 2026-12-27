import type { Negocio } from './types'

export const odontologia: Negocio = {
  slug: "odontologia",
  nome: "Clínica Sorriso Claro",
  seo: {
    titulo: "Clínica Sorriso Claro | Demonstração",
    descricao: "Atendimento odontológico com conversa antes de qualquer procedimento. Página de demonstração de um negócio fictício.",
    imagem: "/og/odontologia.png"
  },
  chamada: "Cuidado com a sua boca, explicado com clareza.",
  intro: "Atendimento odontológico com conversa antes de qualquer procedimento.",
  botao: "Solicitar avaliação",
  mensagem: "Olá, gostaria de solicitar uma avaliação. Quais são os horários disponíveis?",
  horarios: [
    {
      dias: "Segunda a sexta",
      horas: "8h às 18h"
    },
    {
      dias: "Sábado",
      horas: "8h às 12h"
    },
    {
      dias: "Domingo",
      horas: "Fechado"
    }
  ],
  sobre: "Na primeira visita, você passa pela recepção, conversa com calma e entende cada etapa antes de decidir.",
  servicos: [
    {
      nome: "Clínica geral",
      texto: "Consultas de rotina e restaurações."
    },
    {
      nome: "Prevenção",
      texto: "Limpeza e orientação de higiene."
    },
    {
      nome: "Ortodontia",
      texto: "Avaliação para uso de aparelhos."
    },
    {
      nome: "Odontopediatria",
      texto: "Atendimento voltado a crianças."
    }
  ],
  duvidas: [
    {
      nome: "Como funciona a avaliação?",
      texto: "É uma consulta presencial para conversar e examinar antes de indicar qualquer cuidado."
    },
    {
      nome: "Vocês atendem convênios?",
      texto: "A clínica informa aqui os convênios aceitos."
    },
    {
      nome: "Posso remarcar?",
      texto: "Sim. Avise a recepção com antecedência."
    }
  ],
  galeria: [],
  agenda: { servicos: ['Avaliação odontológica', 'Limpeza', 'Avaliação para aparelho'], semSabado: true },
  whatsapp: "",
  endereco: "Endereço ilustrativo — Rua do Exemplo, 100",
  cores: {
    fundo: "#f5fbfd",
    texto: "#0c3442",
    destaque: "#00677f",
    sobreDestaque: "#ffffff",
    apoio: "#dcf1f6"
  }
}
