import { expect, test } from 'vitest'
import { mensagemAgendamento, proximosDias } from '../src/agenda'

test('seis dias futuros, sem domingo', () => {
  const dias = proximosDias(new Date(2026, 11, 26)) // sábado
  expect(dias).toHaveLength(6)
  expect(dias[0]).toContain('28/12')
  expect(dias.join()).not.toMatch(/dom/i)
})
test('mensagem leva as escolhas e avisa que é teste', () => {
  const m = mensagemAgendamento('Barba', 'seg., 28/12', '11:00')
  for (const parte of ['Barba', '28/12', '11:00', 'sem reserva real']) expect(m).toContain(parte)
})
test('pula o sábado quando pedido', () => {
  expect(proximosDias(new Date(2026, 11, 24), 6, true).join()).not.toMatch(/sáb|dom/i)
})
