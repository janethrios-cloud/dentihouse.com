import type { Metadata } from 'next';
import { Building2, Home, CalendarCheck, ClipboardList, Smile, CheckCircle2, XCircle } from 'lucide-react';
import { NEGOCIO, VALORACION, COBERTURA, waLink, WA_MENSAJES } from '@/lib/negocio';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export const metadata: Metadata = {
  title: 'Agenda tu valoración — en la sede de Itagüí o en tu casa',
  description:
    'Agenda tu valoración con DentiHouse: $15.000 en la sede de Itagüí o $30.000 a domicilio en el Área Metropolitana de Medellín. El valor se reembolsa al finalizar tu servicio.',
};

export default function ValoracionPage() {
  return (
    <>
      <section className="bg-[var(--color-bg-soft)] py-12 md:py-16">
        <div className="mx-auto max-w-[var(--container-wide)] px-5 text-center">
          <h1 className="text-3xl md:text-5xl mb-4">Agenda tu valoración</h1>
          <p className="text-[var(--color-ink-soft)] max-w-2xl mx-auto leading-relaxed">
            El primer paso de cualquier servicio. Santiago revisa tu caso,
            te explica las opciones con total claridad y te entrega el
            presupuesto exacto. <strong>{VALORACION.notaReembolso}</strong>
          </p>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="mx-auto max-w-[var(--container-wide)] px-5 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl text-center mb-10">Cómo funciona</h2>
        <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          <Paso
            n="1"
            icon={<CalendarCheck className="w-5 h-5" />}
            titulo="Agenda por WhatsApp"
            body="Escríbenos y elige: sede en Itagüí o visita a tu casa. Te confirmamos fecha y hora."
          />
          <Paso
            n="2"
            icon={<ClipboardList className="w-5 h-5" />}
            titulo="Valoración de tu caso"
            body="Santiago evalúa tu situación, resuelve tus dudas y te entrega un presupuesto claro, sin sorpresas."
          />
          <Paso
            n="3"
            icon={<Smile className="w-5 h-5" />}
            titulo="Fabricamos tu prótesis"
            body="Fabricación propia con entrega ágil. Pagas hasta en 3 cuotas y la valoración se te reembolsa al finalizar."
          />
        </div>
      </section>

      {/* Opciones y precios */}
      <section className="bg-[var(--color-bg-soft)] py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-5 grid md:grid-cols-2 gap-5">
          <div className="bg-white border-2 border-[var(--color-primary)] rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-3">
              <Building2 className="w-6 h-6 text-[var(--color-primary)]" />
              <h2 className="text-xl">En la sede — {VALORACION.sede.precio}</h2>
            </div>
            <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed mb-4">
              {NEGOCIO.direccion}, {NEGOCIO.sede}. Conoce el laboratorio donde
              fabricamos cada pieza.
            </p>
            <a
              href={waLink(WA_MENSAJES.sede)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-sm"
            >
              Agendar en la sede
            </a>
          </div>

          <div className="bg-white border border-[var(--color-bg-mist)] rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-3">
              <Home className="w-6 h-6 text-[var(--color-accent)]" />
              <h2 className="text-xl">A domicilio — {VALORACION.domicilio.precio}</h2>
            </div>
            <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed mb-4">
              Llevamos la Unidad Odontológica Portátil hasta tu sala. Ideal si
              se te dificulta desplazarte o prefieres la comodidad de tu casa.
            </p>
            <a
              href={waLink(WA_MENSAJES.domicilio)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-sm !bg-[var(--color-accent)] hover:!bg-[var(--color-primary)]"
            >
              Consultar domicilio
            </a>
          </div>
        </div>
        <p className="text-center text-sm font-semibold text-[var(--color-ink-soft)] mt-6 px-5">
          En ambos casos, el valor de la valoración se reembolsa al finalizar tu servicio.
        </p>
      </section>

      {/* Cobertura */}
      <section className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl text-center mb-3">Zona de cobertura</h2>
        <p className="text-center text-[var(--color-ink-soft)] mb-8">
          Atendemos en sede a todo el Área Metropolitana. El servicio a
          domicilio está disponible en el sur del Valle de Aburrá.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white rounded-xl overflow-hidden border border-[var(--color-bg-mist)]">
            <thead>
              <tr className="bg-[var(--color-primary)] text-white text-left text-sm">
                <th className="px-5 py-3 font-bold">Municipio</th>
                <th className="px-5 py-3 font-bold">Atención en sede</th>
                <th className="px-5 py-3 font-bold">Domicilio</th>
              </tr>
            </thead>
            <tbody>
              {COBERTURA.map((m) => (
                <tr key={m.municipio} className="border-b border-[var(--color-bg-mist)] last:border-0 text-sm md:text-base">
                  <td className="px-5 py-3 font-semibold">{m.municipio}</td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-1.5 text-[var(--color-primary)]">
                      <CheckCircle2 className="w-4 h-4" /> Sí
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {m.domicilio ? (
                      <span className="inline-flex items-center gap-1.5 text-[var(--color-whatsapp)]">
                        <CheckCircle2 className="w-4 h-4" /> Disponible
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[var(--color-ink-muted)]">
                        <XCircle className="w-4 h-4" /> Solo en sede
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-[var(--color-ink-muted)] text-center mt-6">
          ¿Estás fuera del Área Metropolitana? Por ahora no prestamos servicio
          en otras zonas, pero si visitas Medellín, con gusto te atendemos en
          nuestra sede.
        </p>

        <div className="text-center mt-10">
          <a
            href={waLink(WA_MENSAJES.valoracion)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base"
          >
            <WhatsAppIcon className="w-5 h-5" /> Agendar mi valoración
          </a>
        </div>
      </section>
    </>
  );
}

function Paso({
  n,
  icon,
  titulo,
  body,
}: {
  n: string;
  icon: React.ReactNode;
  titulo: string;
  body: string;
}) {
  return (
    <div className="bg-white border border-[var(--color-bg-mist)] rounded-2xl p-6 relative">
      <span className="absolute top-4 right-5 font-extrabold text-4xl text-[var(--color-bg-mist)]">{n}</span>
      <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-soft)] flex items-center justify-center text-[var(--color-primary)] mb-3">
        {icon}
      </div>
      <h3 className="text-base md:text-lg mb-1.5">{titulo}</h3>
      <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{body}</p>
    </div>
  );
}
