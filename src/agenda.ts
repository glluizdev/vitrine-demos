export const HORARIOS_EXEMPLO = ['09:30', '11:00', '14:30', '16:00']

/** Próximos dias a partir de amanhã, sem domingos. São exemplos, não disponibilidade real. */
export function proximosDias(hoje: Date, quantos = 6, semSabado = false): string[] {
  const dias: string[] = []
  const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())
  while (dias.length < quantos) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && !(semSabado && d.getDay() === 6)) dias.push(d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }))
  }
  return dias
}

export const mensagemAgendamento = (servico: string, dia: string, hora: string) =>
  `Olá! Este é um teste de demonstração, sem reserva real.\nServiço: ${servico}\nDia: ${dia}\nHorário: ${hora}`
