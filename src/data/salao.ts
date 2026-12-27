import type { Negocio } from './types'

export const salao: Negocio = {
  slug: "salao",
  nome: "Ateliê Lume",
  seo: {
    titulo: "Ateliê Lume | Demonstração",
    descricao: "Corte, cor e cuidado em um salão de poucas cadeiras. Página de demonstração de um negócio fictício.",
    imagem: "/og/salao.png"
  },
  chamada: "Seu cabelo, do seu jeito.",
  intro: "Corte, cor e cuidado em um salão de poucas cadeiras.",
  botao: "Consultar horários",
  mensagem: "Olá, gostaria de saber os horários disponíveis.",
  horarios: [
    {
      dias: "Segunda a sexta",
      horas: "10h às 19h"
    },
    {
      dias: "Sábado",
      horas: "9h às 18h"
    },
    {
      dias: "Domingo",
      horas: "Fechado"
    }
  ],
  servicos: [
    {
      nome: "Corte e finalização",
      texto: "Conversa sobre rotina e formato antes da tesoura."
    },
    {
      nome: "Coloração",
      texto: "Tintura, mechas e tonalização."
    },
    {
      nome: "Tratamentos",
      texto: "Hidratação e reconstrução dos fios."
    },
    {
      nome: "Penteados",
      texto: "Para festas e ocasiões."
    },
    {
      nome: "Manicure",
      texto: "Cuidado e esmaltação."
    }
  ],
  galeria: [
    {
      legenda: "Corte em camadas"
    },
    {
      legenda: "Cor em mechas"
    },
    {
      legenda: "Cachos definidos"
    },
    {
      legenda: "Penteado preso"
    },
    {
      legenda: "Esmaltação"
    }
  ],
  agenda: { servicos: ['Corte', 'Coloração', 'Tratamento', 'Penteado', 'Manicure'], horarios: ['10:30', '11:30', '14:30', '16:00'] },
  whatsapp: "",
  endereco: "Endereço ilustrativo — Rua do Exemplo, 100",
  cores: {
    fundo: "#3b1232",
    texto: "#fdeef6",
    destaque: "#ff9ec4",
    sobreDestaque: "#3b1232",
    apoio: "#5a1f4b"
  }
}
