import type { Negocio } from './types'

export const barbearia: Negocio = {
  slug: "barbearia",
  nome: "Barbearia Navalha Norte",
  seo: {
    titulo: "Barbearia Navalha Norte | Demonstração",
    descricao: "Cabelo e barba com hora marcada. Página de demonstração de um negócio fictício.",
    imagem: "/og/barbearia.png"
  },
  chamada: "Corte em dia, sem enrolação.",
  intro: "Cabelo e barba com hora marcada.",
  botao: "Marcar pelo WhatsApp",
  mensagem: "Olá, gostaria de saber os horários disponíveis.",
  horarios: [
    {
      dias: "Segunda a sexta",
      horas: "9h às 20h"
    },
    {
      dias: "Sábado",
      horas: "9h às 17h"
    },
    {
      dias: "Domingo",
      horas: "Fechado"
    }
  ],
  servicos: [
    {
      nome: "Corte",
      texto: "Tesoura ou máquina, com acabamento."
    },
    {
      nome: "Barba",
      texto: "Desenho, toalha quente e navalha."
    },
    {
      nome: "Corte e barba",
      texto: "Os dois na mesma visita."
    },
    {
      nome: "Acabamento",
      texto: "Pezinho e contorno entre um corte e outro."
    }
  ],
  galeria: [
    {
      legenda: "Degradê"
    },
    {
      legenda: "Social clássico"
    },
    {
      legenda: "Crespo com volume"
    },
    {
      legenda: "Barba alinhada"
    }
  ],
  whatsapp: "",
  endereco: "Endereço ilustrativo — Rua do Exemplo, 100",
  cores: {
    fundo: "#17243a",
    texto: "#f4f6fa",
    destaque: "#ffc43d",
    sobreDestaque: "#17243a",
    apoio: "#23355411"
  }
}
