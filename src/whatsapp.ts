export function linkWhatsApp(numero: string, mensagem: string): string | null {
  const n = numero.replace(/[\s()+-]/g, '')
  return /^[1-9]\d{11,14}$/.test(n) ? `https://wa.me/${n}?text=${encodeURIComponent(mensagem)}` : null
}
