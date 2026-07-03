import Link from 'next/link';
import {
  BadgeCheck,
  Home,
  Building2,
  Wrench,
  ShieldCheck,
  CreditCard,
  Factory,
  ArrowRight,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { NEGOCIO, waLink, WA_MENSAJES, VALORACION, EQUIPO } from '@/lib/negocio';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function HomePage() {
  return (
    <>
      {/* ================================================================
          HERO — propuesta de valor + doble CTA (sede primero, domicilio después)
          ================================================================ */}
      <section className="bg-gradient-to-b from-[var(--color-bg-soft)] to-white">
        <div className="mx-auto max-w-[var(--container-wide)] px-5 pt-14 md:pt-24 pb-14 md:pb-20 text-center">
          <p className="inline-flex items-center gap-2 bg-white border border-[var(--color-bg-mist)] rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-6">
            <BadgeCheck className="w-4 h-4" /> Laboratorio dental · 25 años de experiencia
          </p>

          <h1 className="text-4xl md:text-6xl max-w-3xl mx-auto mb-5">
            Recupera la imagen de tu sonrisa
          </h1>

          <p className="text-lg md:text-xl text-[var(--color-ink-soft)] max-w-2xl mx-auto mb-8 leading-relaxed">
            Prótesis dentales de 1 diente a la totalidad, con{' '}
            <strong>fabricación propia</strong> y precios hasta 40% más
            económicos que una clínica*. Visítanos en nuestra sede de Itagüí —
            o si lo prefieres, <strong>vamos hasta tu casa</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-4">
            <a
              href={waLink(WA_MENSAJES.valoracion)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto text-base"
            >
              <WhatsAppIcon className="w-5 h-5" /> Agendar mi valoración
            </a>
            <Link href="/servicios" className="btn-primary w-full sm:w-auto text-base">
              Ver servicios y precios <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-xs text-[var(--color-ink-muted)]">
            Valoración desde {VALORACION.sede.precio} · {VALORACION.notaReembolso}
          </p>
        </div>
      </section>

      {/* ================================================================
          LAS DOS FORMAS DE ATENCIÓN — sede (primero) y domicilio
          ================================================================ */}
      <section className="mx-auto max-w-[var(--container-wide)] px-5 py-14 md:py-20">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-4xl mb-3">Atención como te quede mejor</h2>
          <p className="text-[var(--color-ink-soft)] max-w-xl mx-auto">
            Tú eliges dónde: en nuestro laboratorio o en la comodidad de tu casa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-8 max-w-4xl mx-auto">
          {/* Sede */}
          <div className="border-2 border-[var(--color-primary)] rounded-2xl p-7 md:p-9 relative bg-white">
            <span className="absolute -top-3 left-6 bg-[var(--color-primary)] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Recomendado
            </span>
            <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-soft)] flex items-center justify-center text-[var(--color-primary)] mb-4">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl mb-2">En nuestra sede de Itagüí</h3>
            <p className="text-sm md:text-base text-[var(--color-ink-soft)] leading-relaxed mb-4">
              Conoce el laboratorio de primera mano y a Santiago, nuestro
              técnico con 25 años de experiencia. Estamos en el{' '}
              <strong>C.C. Mediterráneo</strong>, {NEGOCIO.direccion}.
            </p>
            <p className="text-sm font-bold text-[var(--color-primary)] mb-5">
              Valoración: {VALORACION.sede.precio} — reembolsable al finalizar tu servicio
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

          {/* Domicilio */}
          <div className="border border-[var(--color-bg-mist)] rounded-2xl p-7 md:p-9 bg-white">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-soft)] flex items-center justify-center text-[var(--color-accent)] mb-4">
              <Home className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl mb-2">En tu casa</h3>
            <p className="text-sm md:text-base text-[var(--color-ink-soft)] leading-relaxed mb-4">
              ¿No puedes desplazarte? Llevamos nuestra{' '}
              <strong>Unidad Odontológica Portátil</strong> — equipamiento
              profesional que se instala en tu sala. Disponible en Medellín,
              Envigado, Sabaneta, Itagüí, La Estrella y Caldas.
            </p>
            <p className="text-sm font-bold text-[var(--color-accent)] mb-5">
              Valoración: {VALORACION.domicilio.precio} — reembolsable al finalizar tu servicio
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
      </section>

      {/* ================================================================
          SERVICIOS DESTACADOS
          ================================================================ */}
      <section className="bg-[var(--color-bg-soft)] py-14 md:py-20">
        <div className="mx-auto max-w-[var(--container-wide)] px-5">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-4xl mb-3">¿Qué necesita tu sonrisa?</h2>
            <p className="text-[var(--color-ink-soft)] max-w-xl mx-auto">
              De 1 diente a la totalidad. Todos los precios son «desde» — el
              valor exacto se define en tu valoración.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            <ServiceCard
              titulo="Prótesis Total"
              desc="Reemplaza todos los dientes, superior, inferior o ambos."
              precio="desde $590.000"
              href="/servicios#protesis-total"
            />
            <ServiceCard
              titulo="Prótesis Parcial"
              desc="Desde 1 diente, conservando tus dientes naturales."
              precio="desde $250.000"
              href="/servicios#protesis-parcial"
            />
            <ServiceCard
              titulo="Prótesis Flexible"
              desc="La más cómoda y estética: sin ganchos metálicos visibles."
              precio="desde $450.000"
              href="/servicios#protesis-flexible"
            />
            <ServiceCard
              titulo="Reparaciones y Rebases"
              desc="Recupera tu prótesis actual si está suelta o fracturada."
              precio="desde $72.000"
              href="/servicios#rebases-reparaciones"
            />
          </div>

          <div className="text-center mt-8">
            <Link
              href="/servicios"
              className="no-underline inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
            >
              Ver el catálogo completo con precios <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          POR QUÉ DENTIHOUSE — diferenciales
          ================================================================ */}
      <section className="mx-auto max-w-[var(--container-wide)] px-5 py-14 md:py-20">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-4xl mb-3">Por qué DentiHouse</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <Diferencial
            icon={<Factory className="w-5 h-5" />}
            titulo="Fabricación propia"
            body="No dependemos de terceros: fabricamos cada pieza en nuestro laboratorio con micro inyector propio. Por eso entregamos más rápido y cuesta menos."
          />
          <Diferencial
            icon={<Sparkles className="w-5 h-5" />}
            titulo="Hasta 40% más económico*"
            body="Sin intermediarios ni costos de estructura clínica. Los materiales son los mismos de alta calidad."
          />
          <Diferencial
            icon={<BadgeCheck className="w-5 h-5" />}
            titulo="25 años de experiencia"
            body={`${EQUIPO.nombre}, ${EQUIPO.titulo.toLowerCase()}, egresado de la ${EQUIPO.institucion} con mención de honor.`}
          />
          <Diferencial
            icon={<ShieldCheck className="w-5 h-5" />}
            titulo="Garantía y acompañamiento"
            body="La garantía cubre defectos de fabricación y materiales, con acompañamiento técnico gratuito durante todo el período."
          />
          <Diferencial
            icon={<CreditCard className="w-5 h-5" />}
            titulo="Paga hasta en 3 cuotas"
            body="Pago único, 50/50 o en tres partes (50% + 30% + 20%). Y el valor de la valoración se reembolsa al finalizar."
          />
          <Diferencial
            icon={<Wrench className="w-5 h-5" />}
            titulo="Atención exclusiva"
            body="Sin salas de espera llenas: todo el tiempo de la cita es para tu caso."
          />
        </div>

        <p className="text-xs text-[var(--color-ink-muted)] text-center mt-8 max-w-xl mx-auto">
          *Comparado con precios promedio de clínicas y consultorios, gracias a
          la fabricación propia y la ausencia de intermediarios. El precio
          final de cada caso se define en la valoración.
        </p>
      </section>

      {/* ================================================================
          TRANSPARENCIA — qué hacemos y qué no
          ================================================================ */}
      <section className="bg-[var(--color-bg-soft)] py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="text-2xl md:text-3xl mb-4">Transparencia ante todo</h2>
          <p className="text-[var(--color-ink-soft)] leading-relaxed mb-6">
            DentiHouse es un <strong>laboratorio dental</strong>, no una
            clínica odontológica. Nos especializamos en prótesis, reparaciones,
            placas y servicios de laboratorio. No realizamos extracciones,
            implantes, endodoncias ni ortodoncia fija — si tu caso lo requiere,
            te orientamos con gusto hacia el profesional indicado.
          </p>
          <Link
            href="/nosotros"
            className="no-underline inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
          >
            Conoce al equipo y cómo trabajamos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ================================================================
          CTA FINAL
          ================================================================ */}
      <section className="mx-auto max-w-[var(--container-wide)] px-5 py-14 md:py-20">
        <div className="bg-[var(--color-primary)] rounded-3xl px-6 py-12 md:py-16 text-center text-white">
          <h2 className="text-2xl md:text-4xl !text-white mb-4">
            El primer paso es una valoración
          </h2>
          <p className="text-white/85 max-w-xl mx-auto mb-8 leading-relaxed">
            Santiago evalúa tu caso, te explica las opciones y te entrega un
            presupuesto claro — en la sede de Itagüí o en tu casa. Y el valor
            de la valoración se te reembolsa al finalizar el servicio.
          </p>
          <a
            href={waLink(WA_MENSAJES.valoracion)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base"
          >
            <WhatsAppIcon className="w-5 h-5" /> Agendar por WhatsApp
          </a>
          <p className="flex items-center justify-center gap-2 text-xs text-white/60 mt-6">
            <MapPin className="w-3.5 h-3.5" /> {NEGOCIO.direccion} · {NEGOCIO.sede}
          </p>
        </div>
      </section>
    </>
  );
}

/* ==================================================================== */

function ServiceCard({
  titulo,
  desc,
  precio,
  href,
}: {
  titulo: string;
  desc: string;
  precio: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="no-underline bg-white border border-[var(--color-bg-mist)] rounded-2xl p-6 flex flex-col hover:border-[var(--color-primary)] hover:shadow-lg transition-all"
    >
      <h3 className="text-lg mb-2">{titulo}</h3>
      <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed mb-4 flex-1">{desc}</p>
      <p className="text-sm font-bold text-[var(--color-primary)]">{precio}</p>
    </Link>
  );
}

function Diferencial({
  icon,
  titulo,
  body,
}: {
  icon: React.ReactNode;
  titulo: string;
  body: string;
}) {
  return (
    <div className="bg-white border border-[var(--color-bg-mist)] rounded-2xl p-6">
      <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-soft)] flex items-center justify-center text-[var(--color-primary)] mb-3">
        {icon}
      </div>
      <h3 className="text-base md:text-lg mb-1.5">{titulo}</h3>
      <p className="text-sm text-[var(--color-ink-soft)] leading-relaxed">{body}</p>
    </div>
  );
}
