import type { Metadata } from 'next';
import Link from 'next/link';
import { NEGOCIO } from '@/lib/negocio';

export const metadata: Metadata = {
  title: 'Términos y condiciones',
  description:
    'Términos de servicio, garantía y condiciones de DentiHouse — Laboratorio Dental en Itagüí, Antioquia.',
};

export default function TerminosPage() {
  return (
    <article className="mx-auto max-w-[var(--container-prose)] px-5 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl mb-2">Términos y condiciones</h1>
        <p className="text-sm text-[var(--color-ink-muted)]">Última actualización: julio de 2026</p>
      </header>

      <div className="space-y-8 text-[var(--color-ink-soft)] leading-relaxed">
        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Naturaleza del servicio</h2>
          <p>
            DentiHouse es un <strong>laboratorio dental</strong>, no una
            clínica odontológica. Nuestros servicios comprenden la fabricación,
            reparación y ajuste de prótesis dentales, placas, retenedores,
            protectores y servicios de laboratorio relacionados.{' '}
            <strong>No realizamos procedimientos clínicos invasivos</strong>{' '}
            como extracciones, implantes, endodoncias, coronas ni ortodoncia
            fija; si tu caso los requiere, te orientaremos hacia un odontólogo
            clínico.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Precios y valoración</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Los precios publicados en este sitio son valores <strong>«desde»</strong>,
              incluyen materiales y mano de obra, y son informativos. El precio
              exacto de cada caso se define en la valoración previa.
            </li>
            <li>
              La valoración tiene un costo de $15.000 en la sede y $30.000 a
              domicilio, <strong>reembolsable al finalizar el servicio
              contratado</strong>.
            </li>
            <li>
              Las promociones (como limpieza o valoración sin costo) aplican
              condiciones que se informan antes de confirmar la cita.
            </li>
            <li>Los precios pueden actualizarse sin previo aviso.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Formas de pago</h2>
          <p>
            Ofrecemos tres planes: pago único (100% al iniciar), dos cuotas
            (50% al iniciar + 50% al finalizar) o tres cuotas (50% + 30% +
            20%). El plan se acuerda al aceptar el presupuesto.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Garantía</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Cubre:</strong> defectos de fabricación y de materiales.
              Incluye acompañamiento técnico gratuito durante el período de
              garantía.
            </li>
            <li>
              <strong>No cubre:</strong> daños por mal uso (por ejemplo,
              alimentos excesivamente duros), caídas, accidentes o negligencia
              en la higiene de la prótesis.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Cobertura del servicio</h2>
          <p>
            La atención en sede está disponible para cualquier persona. El
            servicio a domicilio está disponible únicamente en los municipios
            del Área Metropolitana de Medellín indicados en la página de{' '}
            <Link href="/valoracion">valoración</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Resultados</h2>
          <p>
            Cada caso es distinto: la adaptación a una prótesis depende de
            factores propios de cada persona. Trabajamos con materiales de
            calidad y ajustes incluidos para lograr la mejor adaptación
            posible, pero los tiempos y la experiencia pueden variar entre
            pacientes.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Ley aplicable</h2>
          <p>
            Estos términos se rigen por las leyes de la República de Colombia,
            incluido el Estatuto del Consumidor (Ley 1480 de 2011).
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Contacto</h2>
          <p>
            WhatsApp {NEGOCIO.whatsappDisplay} ·{' '}
            <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a> ·{' '}
            {NEGOCIO.direccion}, {NEGOCIO.sede}.
          </p>
        </section>
      </div>
    </article>
  );
}
