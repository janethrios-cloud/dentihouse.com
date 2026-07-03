import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { NEGOCIO } from '@/lib/negocio';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://dentihouse.com'),
  title: {
    default: 'DentiHouse — Prótesis Dentales en Itagüí y a Domicilio en Medellín',
    template: '%s · DentiHouse',
  },
  description:
    'Laboratorio dental con 25 años de experiencia. Prótesis totales, parciales y flexibles con fabricación propia. Sede en Itagüí y atención a domicilio en el Área Metropolitana de Medellín.',
  openGraph: {
    title: 'DentiHouse — Laboratorio Dental',
    description:
      'Prótesis dentales con fabricación propia. Sede en Itagüí y servicio a domicilio en el Área Metropolitana de Medellín.',
    type: 'website',
    locale: 'es_CO',
    siteName: 'DentiHouse',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        {/* Schema.org — negocio local (clave para aparecer en Google Maps/búsquedas locales) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'DentiHouse',
              description:
                'Laboratorio dental especializado en prótesis totales, parciales y flexibles. Atención en sede (Itagüí) y a domicilio en el Área Metropolitana de Medellín.',
              url: 'https://dentihouse.com',
              email: NEGOCIO.email,
              telephone: `+${NEGOCIO.whatsapp}`,
              address: {
                '@type': 'PostalAddress',
                streetAddress: `${NEGOCIO.direccion}, Centro Comercial Mediterráneo`,
                addressLocality: 'Itagüí',
                addressRegion: 'Antioquia',
                addressCountry: 'CO',
              },
              areaServed: [
                'Medellín', 'Itagüí', 'Envigado', 'Sabaneta', 'La Estrella',
                'Caldas', 'Bello', 'Copacabana', 'Girardota', 'Barbosa',
              ],
              priceRange: '$$',
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-ink)] overflow-x-hidden">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
