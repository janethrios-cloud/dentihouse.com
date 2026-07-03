import { NEGOCIO, waLink, WA_MENSAJES } from '@/lib/negocio';
import WhatsAppIcon from './WhatsAppIcon';

/** Botón flotante de WhatsApp — visible en todo el sitio (el canal de conversión). */
export default function WhatsAppFloat() {
  return (
    <a
      href={waLink(WA_MENSAJES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir a ${NEGOCIO.nombre} por WhatsApp`}
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[var(--color-whatsapp)] text-white shadow-[0_6px_20px_rgba(37,211,102,0.45)] hover:scale-105 transition-transform"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
