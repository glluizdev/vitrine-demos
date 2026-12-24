import { barbearia } from './barbearia'
import { fisioterapia } from './fisioterapia'
import { odontologia } from './odontologia'
import { salao } from './salao'
import type { Negocio } from './types'
export const negocios: Negocio[] = [barbearia, odontologia, fisioterapia, salao]
export const buscar = (caminho: string) => negocios.find(n => `/${n.slug}` === (caminho.replace(/\/+$/, '') || '/'))
