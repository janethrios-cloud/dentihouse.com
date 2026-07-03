import type { Metadata } from 'next';
import { Award, GraduationCap, BadgeCheck, ShieldCheck, XCircle, MapPin } from 'lucide-react';
import { NEGOCIO, EQUIPO, NO_HACEMOS, waLink, WA_MENSAJES } from '@/lib/negocio';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export const metadata: Metadata = {
  title: 'Nosotros — 25 años de experiencia en laboratorio dental',
  description:
    'Conoce a DentiHouse: laboratorio dental en Itagüí liderado por Santiago Andrés Botero, técnico laboratorista con 25 años de experiencia y fabricación propia de prótesis.',
};

export default function NosotrosPage() {
  return (
    <>
      <section className="bg-[var(--color-bg-soft)] py-12 md:py-16">
        <div className="mx-auto max-w-[var(--container-wide)] px-5 text-center">
          <h1 className="text-3xl md:text-5xl mb-4">Nosotros</h1>
          <p className="text-[var(--color-ink-soft)] max-w-2xl mx-auto leading-relaxed">
            Un laboratorio dental con sede propia en Itagüí, fabricación propia
            y un compromiso simple: soluciones confiables a precios justos.
          </p>
        </div>
      </section>

      {/* Santiago */}
      <section className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <div className="bg-white border border-[var(--color-bg-mist)] rounded-3xl p-8 md:p-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-2">
            Tu técnico
          </p>
          <h2 className="text-2xl md:text-4xl mb-6">{EQUIPO.nombre}</h2>

          <ul className="space-y-4 mb-8">
            <CredencialItem
              icon={<BadgeCheck className="w-5 h-5" />}
              titulo={EQUIPO.titulo}
              detalle={EQUIPO.experiencia}
            />
            <CredencialItem
              icon={<GraduationCap className="w-5 h-5" />}
              titulo="Formación"
              detalle={EQUIPO.institucion}
            />
            <CredencialItem
              icon={<Award className="w-5 h-5" />}
              titulo="Distinción"
              detalle={EQUIPO.distincion}
            />
          </ul>

          <p className="text-[var(--color-ink-soft)] leading-relaxed mb-4">
            Desde 1999, Santiago ha dedicado su carrera a la fabricación de
            prótesis dentales. En DentiHouse cada pieza pasa por sus manos:
            desde la valoración inicial hasta la entrega y los ajustes de
            garantía. Sin intermediarios, sin turnos apurados — atención
            exclusiva para cada caso.
          </p>
          <p className="text-[var(--color-ink-soft)] leading-relaxed">
            Sus certificados están disponibles para consulta, y puedes conocer
            el laboratorio en persona antes de iniciar cualquier servicio.
          </p>
        </div>
      </section>

      {/* La sede */}
      <section className="bg-[var(--color-bg-soft)] py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-2xl md:text-3xl mb-4">Nuestra sede</h2>
          <p className="text-[var(--color-ink-soft)] leading-relaxed mb-6 max-w-xl mx-auto">
            Estamos en el <strong>{NEGOCIO.sede}</strong> —{' '}
            {NEGOCIO.direccion}. Ven, conoce el laboratorio donde fabricamos
            cada prótesis y resuelve todas tus dudas en persona.
          </p>
          <a
            href={NEGOCIO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            <MapPin className="w-4 h-4" /> Ver en Google Maps
          </a>
        </div>
      </section>

      {/* Qué NO hacemos */}
      <section className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl mb-3">Lo que no hacemos (y por qué te lo decimos)</h2>
          <p className="text-[var(--color-ink-soft)] max-w-xl mx-auto leading-relaxed">
            DentiHouse es un <strong>laboratorio dental, no una clínica
            odontológica</strong>. Preferimos decírtelo con claridad: estos
            procedimientos requieren un odontólogo clínico y no hacen parte de
            nuestros servicios.
          </p>
        </div>

        <ul className="space-y-3 max-w-xl mx-auto">
          {NO_HACEMOS.map((item) => (
            <li
              key={item.servicio}
              className="flex items-start gap-3 bg-white border border-[var(--color-bg-mist)] rounded-xl p-4"
            >
              <XCircle className="w-5 h-5 text-[var(--color-ink-muted)] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-sm md:text-base">{item.servicio}</p>
                <p className="text-sm text-[var(--color-ink-soft)]">{item.razon}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-3 bg-[var(--color-bg-soft)] rounded-xl p-5 max-w-xl mx-auto mt-6">
          <ShieldCheck className="w-5 h-5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
          <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">
            Si tu caso necesita alguno de estos procedimientos, te orientamos
            con gusto hacia el profesional indicado. Nuestra especialidad son
            las prótesis, reparaciones, placas y servicios de laboratorio.
          </p>
        </div>

        <div className="text-center mt-10">
          <a
            href={waLink(WA_MENSAJES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base"
          >
            <WhatsAppIcon className="w-5 h-5" /> Hablar con Santiago
          </a>
        </div>
      </section>
    </>
  );
}

function CredencialItem({
  icon,
  titulo,
  detalle,
}: {
  icon: React.ReactNode;
  titulo: string;
  detalle: string;
}) {
  return (
    <li className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-soft)] flex items-center justify-center text-[var(--color-primary)] flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="font-bold">{titulo}</p>
        <p className="text-sm text-[var(--color-ink-soft)]">{detalle}</p>
      </div>
    </li>
  );
}
