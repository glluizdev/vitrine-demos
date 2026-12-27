import type { Negocio } from './types'

export const fisioterapia: Negocio = {
  slug: "fisioterapia",
  nome: "Espaço Movimento Fisioterapia",
  seo: {
    titulo: "Espaço Movimento Fisioterapia | Demonstração",
    descricao: "Atendimento com horário reservado, no espaço ou em casa. Página de demonstração de um negócio fictício.",
    imagem: "/og/fisioterapia.png"
  },
  chamada: "Um lugar calmo para voltar a se mexer.",
  intro: "Atendimento com horário reservado, no espaço ou em casa.",
  botao: "Consultar disponibilidade",
  mensagem: "Olá, gostaria de consultar a disponibilidade de horários.",
  horarios: [
    {
      dias: "Segunda a sexta",
      horas: "7h às 19h"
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
  sobre: "Sala ampla, área de exercícios e boxes reservados. Cada atendimento tem horário reservado.",
  servicos: [
    {
      nome: "Atendimento individual",
      texto: "Sessão reservada, um profissional por vez."
    },
    {
      nome: "Pilates em pequenos grupos",
      texto: "Turmas reduzidas com acompanhamento."
    },
    {
      nome: "Atendimento domiciliar",
      texto: "Visita em casa, conforme a região."
    }
  ],
  galeria: [
    {
      legenda: "Sala de exercícios"
    },
    {
      legenda: "Box de atendimento"
    }
  ],
  agenda: { servicos: ['Sessão de fisioterapia', 'Pilates em pequeno grupo', 'Atendimento domiciliar'], semSabado: true },
  whatsapp: "",
  endereco: "Endereço ilustrativo — Rua do Exemplo, 100",
  cores: {
    fundo: "#eef2e6",
    texto: "#22331f",
    destaque: "#3d5a2a",
    sobreDestaque: "#ffffff",
    apoio: "#dbe4c9"
  }
}
