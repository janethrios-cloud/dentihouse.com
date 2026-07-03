import type { Metadata } from 'next';
import { NEGOCIO } from '@/lib/negocio';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Cómo DentiHouse recolecta, usa y protege tus datos personales.',
};

export default function PrivacidadPage() {
  return (
    <article className="mx-auto max-w-[var(--container-prose)] px-5 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl mb-2">Política de privacidad</h1>
        <p className="text-sm text-[var(--color-ink-muted)]">Última actualización: julio de 2026</p>
      </header>

      <div className="space-y-8 text-[var(--color-ink-soft)] leading-relaxed">
        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Quiénes somos</h2>
          <p>
            DentiHouse es un laboratorio dental con sede en {NEGOCIO.direccion},{' '}
            {NEGOCIO.sede}. Para cualquier asunto relacionado con tus datos
            personales puedes escribirnos a{' '}
            <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a> o al
            WhatsApp {NEGOCIO.whatsappDisplay}.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Qué datos recolectamos</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Datos de contacto:</strong> cuando nos escribes por
              WhatsApp o email recibimos tu nombre, número y el contenido de tu
              mensaje, para agendar tu valoración y responder tus consultas.
            </li>
            <li>
              <strong>Datos de agendamiento:</strong> dirección (para
              valoraciones a domicilio), municipio y detalles del servicio que
              necesitas.
            </li>
            <li>
              <strong>Datos de navegación:</strong> el sitio puede usar
              herramientas de analítica y publicidad (como Google Analytics y
              el píxel de Meta) que recolectan información técnica mediante
              cookies: páginas visitadas, dispositivo y eventos de interacción.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Para qué los usamos</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Agendar y prestar el servicio que solicitas (valoración, fabricación, garantía).</li>
            <li>Responder tus consultas y hacer seguimiento a tu caso.</li>
            <li>Medir el rendimiento del sitio y de nuestras campañas publicitarias.</li>
          </ul>
          <p className="mt-3">
            <strong>No vendemos ni alquilamos tus datos personales a terceros.</strong>
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Tus derechos (Ley 1581 de 2012)</h2>
          <p>
            Como titular de tus datos puedes conocerlos, actualizarlos,
            rectificarlos o solicitar su eliminación, así como revocar la
            autorización para su tratamiento. Escríbenos a{' '}
            <a href={`mailto:${NEGOCIO.email}`}>{NEGOCIO.email}</a> y
            atenderemos tu solicitud en los plazos que establece la ley
            colombiana de protección de datos personales.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Cookies</h2>
          <p>
            Puedes gestionar o bloquear las cookies desde la configuración de
            tu navegador. También puedes ajustar tus preferencias de anuncios
            en las plataformas:{' '}
            <a href="https://www.facebook.com/ads/preferences" target="_blank" rel="noopener noreferrer">
              preferencias de Meta
            </a>{' '}
            y{' '}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
              configuración de Google
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Seguridad y retención</h2>
          <p>
            Aplicamos medidas razonables de seguridad y conservamos tus datos
            solo mientras sean necesarios para prestarte el servicio, cumplir
            la garantía y las obligaciones legales aplicables.
          </p>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl mb-2 text-[var(--color-ink)]">Cambios</h2>
          <p>
            Podemos actualizar esta política ocasionalmente. La fecha al inicio
            indica la versión vigente.
          </p>
        </section>
      </div>
    </article>
  );
}
