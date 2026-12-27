export type Slug = 'barbearia' | 'odontologia' | 'fisioterapia' | 'salao'
export interface Item { nome: string; texto: string }
/** Sem `src`, aparece a ilustração. Com `src`, a imagem de public/. */
export interface Imagem { legenda: string; src?: string }
export interface Negocio {
  slug: Slug
  nome: string
  seo: { titulo: string; descricao: string; imagem: string }
  cores: { fundo: string; texto: string; destaque: string; sobreDestaque: string; apoio: string }
  chamada: string
  intro: string
  botao: string
  mensagem: string
  /** Vazio usa WHATSAPP_PADRAO. */
  whatsapp: string
  endereco: string
  horarios: { dias: string; horas: string }[]
  servicos: Item[]
  galeria: Imagem[]
  /** Ajustes do agendamento de exemplo. Sem isto, usa os serviços da página e os horários padrão. */
  agenda?: { servicos?: string[]; horarios?: string[]; semSabado?: boolean }
  sobre?: string
  duvidas?: Item[]
}
