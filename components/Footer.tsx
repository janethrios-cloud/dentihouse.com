import Link from 'next/link';
import { MapPin, Mail, Clock } from 'lucide-react';
import { NEGOCIO, waLink, WA_MENSAJES } from '@/lib/negocio';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-primary)] text-white mt-20">
      <div className="mx-auto max-w-[var(--container-wide)] px-5 py-12 grid gap-10 md:grid-cols-3">
        {/* Marca */}
        <div>
          <p className="font-[var(--font-heading)] font-extrabold text-xl mb-1">DentiHouse</p>
          <p className="text-xs uppercase tracking-widest text-white/70 mb-4">
            Laboratorio Dental
          </p>
          <p className="text-sm text-white/85 leading-relaxed max-w-xs">
            Prótesis dentales con fabricación propia. Atención en nuestra sede
            de Itagüí y servicio a domicilio en el Área Metropolitana de
            Medellín.
          </p>
        </div>

        {/* Contacto */}
        <div className="space-y-3 text-sm">
          <p className="text-xs uppercase tracking-widest text-white/70 mb-3">Contacto</p>
          <a
            href={waLink(WA_MENSAJES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline flex items-center gap-2.5 text-white/90 hover:text-white"
          >
            <WhatsAppIcon className="w-4 h-4" /> {NEGOCIO.whatsappDisplay}
          </a>
          <a
            href={`mailto:${NEGOCIO.email}`}
            className="no-underline flex items-center gap-2.5 text-white/90 hover:text-white"
          >
            <Mail className="w-4 h-4" /> {NEGOCIO.email}
          </a>
          <a
            href={NEGOCIO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline flex items-start gap-2.5 text-white/90 hover:text-white"
          >
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>
              {NEGOCIO.direccion}
              <br />
              {NEGOCIO.sede}
            </span>
          </a>
          <p className="flex items-center gap-2.5 text-white/70">
            <Clock className="w-4 h-4" /> Cobertura: {NEGOCIO.cobertura}
          </p>
        </div>

        {/* Enlaces */}
        <div className="text-sm">
          <p className="text-xs uppercase tracking-widest text-white/70 mb-3">Explorar</p>
          <ul className="space-y-2">
            <li><Link href="/servicios" className="no-underline text-white/90 hover:text-white">Servicios y precios</Link></li>
            <li><Link href="/valoracion" className="no-underline text-white/90 hover:text-white">Agenda tu valoración</Link></li>
            <li><Link href="/nosotros" className="no-underline text-white/90 hover:text-white">Nosotros</Link></li>
            <li><Link href="/privacidad" className="no-underline text-white/90 hover:text-white">Política de privacidad</Link></li>
            <li><Link href="/terminos" className="no-underline text-white/90 hover:text-white">Términos y condiciones</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto max-w-[var(--container-wide)] px-5 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© {year} DentiHouse · Laboratorio Dental · Itagüí, Antioquia</p>
          <p>
            Somos un laboratorio dental, no una clínica odontológica. No
            realizamos procedimientos clínicos invasivos.
          </p>
        </div>
      </div>
    </footer>
  );
}
