'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { waLink, WA_MENSAJES } from '@/lib/negocio';
import WhatsAppIcon from './WhatsAppIcon';

const NAV = [
  { href: '/servicios', label: 'Servicios y precios' },
  { href: '/valoracion', label: 'Agenda tu valoración' },
  { href: '/nosotros', label: 'Nosotros' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[var(--color-bg-mist)]">
      <div className="mx-auto max-w-[var(--container-wide)] px-5 py-3.5 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="no-underline flex items-baseline gap-1.5">
          <span className="font-[var(--font-heading)] font-extrabold text-xl tracking-tight text-[var(--color-primary)]">
            DentiHouse
          </span>
          <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-widest text-[var(--color-ink-muted)]">
            Laboratorio Dental
          </span>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`no-underline text-sm font-semibold transition-colors hover:text-[var(--color-primary)] ${
                pathname === item.href ? 'text-[var(--color-primary)]' : 'text-[var(--color-ink-soft)]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={waLink(WA_MENSAJES.valoracion)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !py-2.5 !px-4 text-sm"
          >
            <WhatsAppIcon className="w-4 h-4" /> WhatsApp
          </a>
        </nav>

        {/* Toggle móvil */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-[var(--color-primary)]"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menú móvil */}
      {open && (
        <nav className="md:hidden border-t border-[var(--color-bg-mist)] bg-white px-5 py-4 flex flex-col gap-4">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="no-underline text-base font-semibold text-[var(--color-ink)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={waLink(WA_MENSAJES.valoracion)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm"
          >
            <WhatsAppIcon className="w-4 h-4" /> Agendar por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
