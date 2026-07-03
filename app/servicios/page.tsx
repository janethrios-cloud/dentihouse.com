import type { Metadata } from 'next';
import { Info } from 'lucide-react';
import { CATALOGO, VALORACION, PLANES_PAGO, waLink, WA_MENSAJES } from '@/lib/negocio';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export const metadata: Metadata = {
  title: 'Servicios y precios — Prótesis dentales desde $250.000',
  description:
    'Catálogo completo: prótesis totales, parciales y flexibles, rebases, reparaciones, placas de bruxismo y más. Precios claros desde $72.000. Sede en Itagüí y domicilio en Medellín.',
};

export default function ServiciosPage() {
  return (
    <>
      {/* Encabezado */}
      <section className="bg-[var(--color-bg-soft)] py-12 md:py-16">
        <div className="mx-auto max-w-[var(--container-wide)] px-5 text-center">
          <h1 className="text-3xl md:text-5xl mb-4">Servicios y precios</h1>
          <p className="text-[var(--color-ink-soft)] max-w-2xl mx-auto leading-relaxed">
            Precios transparentes con materiales y mano de obra incluidos.
            Todos los valores son <strong>«desde»</strong>: el precio exacto de
            tu caso se define en la valoración.
          </p>
        </div>
      </section>

      {/* Índice rápido */}
      <nav className="mx-auto max-w-[var(--container-wide)] px-5 py-6 flex flex-wrap gap-2 justify-center">
        {CATALOGO.map((cat) => (
          <a
            key={cat.slug}
            href={`#${cat.slug}`}
            className="no-underline text-xs md:text-sm font-semibold bg-white border border-[var(--color-bg-mist)] rounded-full px-4 py-2 text-[var(--color-ink-soft)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
          >
            {cat.titulo}
          </a>
        ))}
      </nav>

      {/* Catálogo */}
      <div className="mx-auto max-w-3xl px-5 pb-10 space-y-12 md:space-y-16">
        {CATALOGO.map((cat) => (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-24">
            <h2 className="text-2xl md:text-3xl mb-2">{cat.titulo}</h2>
            <p className="text-[var(--color-ink-soft)] leading-relaxed mb-4">{cat.descripcion}</p>

            {cat.nota && (
              <p className="flex items-start gap-2.5 bg-[var(--color-bg-soft)] rounded-xl px-4 py-3 text-sm text-[var(--color-ink-soft)] mb-4">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--color-accent)]" />
                {cat.nota}
              </p>
            )}

            {cat.grupos.map((grupo, i) => (
              <div key={i} className="mb-4">
                {grupo.titulo && (
                  <h3 className="text-base font-bold uppercase tracking-wider text-[var(--color-ink-muted)] mb-2 mt-6">
                    {grupo.titulo}
                  </h3>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-white rounded-xl overflow-hidden border border-[var(--color-bg-mist)]">
                    <tbody>
                      {grupo.items.map((item) => (
                        <tr
                          key={item.servicio}
                          className="border-b border-[var(--color-bg-mist)] last:border-0"
                        >
                          <td className="px-4 md:px-5 py-3.5 text-sm md:text-base">
                            {item.servicio}
                          </td>
                          <td className="px-4 md:px-5 py-3.5 text-sm md:text-base font-bold text-[var(--color-primary)] text-right whitespace-nowrap">
                            {item.precio}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            <a
              href={waLink(`Hola DentiHouse, quiero una cotización de ${cat.titulo}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline inline-flex items-center gap-2 text-sm font-bold text-[var(--color-whatsapp)] hover:opacity-80"
            >
              <WhatsAppIcon className="w-4 h-4" /> Cotizar {cat.titulo} por WhatsApp
            </a>
          </section>
        ))}
      </div>

      {/* Valoración + planes de pago */}
      <section className="bg-[var(--color-bg-soft)] py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-2xl md:text-3xl mb-6 text-center">Valoración y formas de pago</h2>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-2xl border border-[var(--color-bg-mist)] p-6 text-center">
              <p className="text-sm text-[var(--color-ink-soft)] mb-1">Valoración en sede (Itagüí)</p>
              <p className="text-3xl font-extrabold text-[var(--color-primary)]">{VALORACION.sede.precio}</p>
            </div>
            <div className="bg-white rounded-2xl border border-[var(--color-bg-mist)] p-6 text-center">
              <p className="text-sm text-[var(--color-ink-soft)] mb-1">Valoración a domicilio</p>
              <p className="text-3xl font-extrabold text-[var(--color-accent)]">{VALORACION.domicilio.precio}</p>
            </div>
          </div>
          <p className="text-center text-sm font-semibold text-[var(--color-ink-soft)] mb-10">
            💙 {VALORACION.notaReembolso}
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {PLANES_PAGO.map((plan) => (
              <div
                key={plan.nombre}
                className="bg-white rounded-2xl border border-[var(--color-bg-mist)] p-5 text-center"
              >
                <p className="font-bold mb-1">{plan.nombre}</p>
                <p className="text-sm text-[var(--color-ink-soft)]">{plan.detalle}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={waLink(WA_MENSAJES.precios)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base"
            >
              <WhatsAppIcon className="w-5 h-5" /> Pedir mi cotización
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
