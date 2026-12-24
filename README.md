# Vitrine de demonstrações

Requer Node 22 ou mais recente.

```bash
npm install
npm run dev                     # http://localhost:5173
npm run build && npm run preview  # http://localhost:4173
npm test
npm run typecheck
```

Rotas: `/`, `/barbearia`, `/odontologia`, `/fisioterapia`, `/salao`.

Para abrir no celular, use a mesma rede Wi-Fi e o endereço "Network" mostrado no terminal. Versão publicada: https://vitrine-demos-eight.vercel.app

## Seu WhatsApp
Em `src/config.ts`, preencha `WHATSAPP_PADRAO` com país, DDD e número. Vazio, o botão mostra só a prévia.
O campo `whatsapp` de um negócio tem prioridade sobre o padrão. O número fica visível no site.

## Personalizar para um cliente
1. Edite `src/data/<segmento>.ts`: nome, `seo`, cores, textos, serviços, endereço, horários, contato e mensagem.
2. Fotos: salve em `public/fotos/` e adicione `src: '/fotos/arquivo.webp'` ao item de `galeria`. Use só fotos autorizadas.
3. Imagem de compartilhamento (1200×630): substitua `public/og/<segmento>.png` ou edite e rode `scripts/og.py` (ele sobrescreve todas).
4. Ao virar um site real, revise o aviso "fictício" (`src/main.tsx`, `src/components/Blocos.tsx`), a frase em `seo.descricao` e o bloqueio de indexação (`index.html`, `public/_headers`).
   Em saúde, confirme com o cliente as regras do conselho profissional antes de publicar.

## Publicação
O `vercel.json` define `npm run build`, saída `dist` e os cabeçalhos de demonstração. Na Vercel, a variável `SITE_URL` deve apontar para a URL pública definitiva (usada na imagem de compartilhamento gerada em `dist/<rota>/index.html`).
Localmente, copie `.env.example` para `.env`, defina `SITE_URL` e rode o build. A hospedagem precisa servir `dist/<rota>/index.html`.
`_headers` só funciona em algumas hospedagens; a meta `noindex` vale em todas. O `noindex` não torna o link privado.

## Origem das imagens
| Arquivo | Origem | Licença |
|---|---|---|
| Ilustrações da galeria (SVG em `src/components/Blocos.tsx`) | Feitas para este projeto | Sem material de terceiros |
| `public/og/*.png` | Geradas por `scripts/og.py`, fonte DejaVu | Arte própria; fonte sob licença DejaVu |

Não há fotos nem fontes externas.
