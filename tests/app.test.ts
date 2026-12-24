import { existsSync } from 'node:fs'
import { expect, test } from 'vitest'
import { buscar, negocios } from '../src/data'
import { linkWhatsApp } from '../src/whatsapp'

test('sem número válido não cria link', () => {
  for (const n of ['', '123', 'abc', '00000000000000']) expect(linkWhatsApp(n, 'oi')).toBeNull()
})
test('monta link com mensagem codificada', () => {
  expect(linkWhatsApp('+55 (11) 90000-0000', 'Olá, tudo?')).toBe('https://wa.me/5511900000000?text=Ol%C3%A1%2C%20tudo%3F')
})
test('quatro rotas, com e sem barra final', () => {
  for (const s of ['barbearia', 'odontologia', 'fisioterapia', 'salao']) {
    expect(buscar(`/${s}`)?.slug).toBe(s)
    expect(buscar(`/${s}/`)?.slug).toBe(s)
  }
  expect(buscar('/outra')).toBeUndefined()
})
test('cada negócio tem imagem de compartilhamento', () => {
  for (const n of negocios) expect(existsSync('public' + n.seo.imagem)).toBe(true)
})
