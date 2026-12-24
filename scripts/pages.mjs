// Gera um index.html por rota, para a prévia do link sair certa sem executar JavaScript.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer, loadEnv } from 'vite'
const site = (loadEnv('production', process.cwd(), '').SITE_URL ?? '').replace(/\/$/, '')
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const { negocios } = await vite.ssrLoadModule('/src/data/index.ts')
await vite.close()
const base = readFileSync('dist/index.html', 'utf8')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const meta = (html, attr, valor) => html.replace(new RegExp(`(${attr} content=")[^"]*`), (_, a) => a + esc(valor))
for (const n of negocios) {
  let h = base.replace(/<title>.*<\/title>/, () => `<title>${esc(n.seo.titulo)}</title>`)
  h = meta(h, 'name="description"', n.seo.descricao)
  h = meta(h, 'property="og:title"', n.seo.titulo)
  h = meta(h, 'property="og:description"', n.seo.descricao)
  h = meta(h, 'property="og:image"', site + n.seo.imagem)
  mkdirSync(`dist/${n.slug}`, { recursive: true })
  writeFileSync(`dist/${n.slug}/index.html`, h)
}
writeFileSync('dist/index.html', meta(base, 'property="og:image"', site + '/og/inicio.png'))
if (!site) console.warn('Aviso: SITE_URL vazio; og:image ficará relativa.')
