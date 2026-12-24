import { useRef, useState } from 'react'
import { WHATSAPP_PADRAO } from '../config'
import type { Negocio } from '../data/types'
import { linkWhatsApp } from '../whatsapp'

export function Contato({ n }: { n: Negocio }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [aviso, setAviso] = useState('')
  const link = linkWhatsApp(n.whatsapp || WHATSAPP_PADRAO, n.mensagem)
  if (link) return <a className="botao" href={link} target="_blank" rel="noopener noreferrer">{n.botao}</a>
  const copiar = () => navigator.clipboard?.writeText(n.mensagem).then(() => setAviso('Mensagem copiada.'), () => setAviso('Não foi possível copiar.'))
    ?? setAviso('Cópia indisponível neste navegador.')
  return <>
    <button className="botao" onClick={() => { setAviso(''); ref.current?.showModal() }}>{n.botao}</button>
    <dialog ref={ref} aria-label="Prévia da mensagem">
      <h2>Prévia da mensagem</h2>
      <p className="balao">{n.mensagem}</p>
      <p>Esta demonstração não tem número configurado. Nada foi enviado.</p>
      <p role="status">{aviso}</p>
      <button onClick={copiar}>Copiar mensagem</button>
      <form method="dialog"><button>Fechar</button></form>
    </dialog>
  </>
}
