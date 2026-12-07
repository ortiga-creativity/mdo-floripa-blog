// Links de WhatsApp usados no site: contato com a MDO e compartilhamento de páginas.
import siteSettings from '../content/settings/site.json';

export const WA_NUMBER: string = siteSettings.whatsappNumber;

/** Abre uma conversa com a MDO Floripa com a mensagem já escrita. */
export function waContato(texto: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;
}

/** Abre o WhatsApp para a pessoa escolher com quem compartilhar o texto. */
export function waCompartilhar(texto: string): string {
  return `https://wa.me/?text=${encodeURIComponent(texto)}`;
}

/** Ícone do WhatsApp (mesmo traçado do botão flutuante do site). */
export const WA_ICON_PATH =
  'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.005c5.46 0 9.91-4.45 9.91-9.91C21.98 6.46 17.53 2 12.04 2zm5.83 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.13-.98-.32-1.69-.62-2.98-1.29-4.92-4.28-5.07-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.6.86 2.08.93 2.23.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12.99 2.06 1.3 2.36 1.45.3.15.48.12.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.57.35.07.13.07.72-.18 1.42z';
