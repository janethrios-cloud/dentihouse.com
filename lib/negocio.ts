/**
 * Datos maestros de DentiHouse — única fuente de verdad del sitio.
 * Basado en: Base de Conocimiento v4.2 (documento maestro).
 *
 * ⚠️ Pendiente confirmar con Janeth:
 * - WhatsApp: el documento menciona 3043510952 (identidad) y 3022521681 (pie).
 *   Se usa 3043510952 hasta confirmación.
 * - Dirección: documento dice Calle 50a # 48-27; el sitio viejo decía Calle 50 # 48-38.
 *   Se usa la del documento hasta confirmación.
 */

export const NEGOCIO = {
  nombre: 'DentiHouse',
  tipo: 'Laboratorio Dental',
  eslogan: 'Recupera la imagen de tu sonrisa',
  whatsapp: '573043510952',
  whatsappDisplay: '304 351 0952',
  email: 'info@dentihouses.com',
  direccion: 'Calle 50a # 48-27, Local 101',
  sede: 'Centro Comercial Mediterráneo, Itagüí, Antioquia',
  cobertura: 'Área Metropolitana de Medellín',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Mediterr%C3%A1neo+Itag%C3%BC%C3%AD',
} as const;

export function waLink(mensaje: string): string {
  return `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const WA_MENSAJES = {
  general: 'Hola DentiHouse, quiero información sobre sus servicios de prótesis dental.',
  valoracion: 'Hola DentiHouse, quiero agendar una valoración.',
  sede: 'Hola DentiHouse, quiero agendar una valoración en la sede de Itagüí.',
  domicilio: 'Hola DentiHouse, quiero información sobre la valoración a domicilio.',
  precios: 'Hola DentiHouse, quiero una cotización para mi caso.',
} as const;

// ============================================================================
// Catálogo de servicios y precios (todos los precios son "desde")
// ============================================================================

export interface ItemPrecio {
  servicio: string;
  precio: string; // formateado, ej: "desde $590.000"
}

export interface CategoriaServicio {
  slug: string;
  titulo: string;
  descripcion: string;
  nota?: string;
  grupos: { titulo?: string; items: ItemPrecio[] }[];
}

export const CATALOGO: CategoriaServicio[] = [
  {
    slug: 'protesis-total',
    titulo: 'Prótesis Total',
    descripcion:
      'Para quienes necesitan reemplazar la totalidad de los dientes superiores, inferiores o ambos. Fabricación propia con materiales de alta calidad.',
    nota: 'La acrílica de alto impacto es más resistente a golpes y caídas — recomendada para personas activas.',
    grupos: [
      {
        items: [
          { servicio: 'Superior — acrílica común', precio: 'desde $590.000' },
          { servicio: 'Superior — acrílica alto impacto', precio: 'desde $670.000' },
          { servicio: 'Superior — paladar transparente + rejilla', precio: 'desde $670.000' },
          { servicio: 'Inferior — acrílica común', precio: 'desde $590.000' },
          { servicio: 'Inferior — acrílica alto impacto', precio: 'desde $670.000' },
          { servicio: 'Bimaxilar (ambas) — acrílica común', precio: 'desde $1.080.000' },
          { servicio: 'Bimaxilar (ambas) — alto impacto', precio: 'desde $1.170.000' },
        ],
      },
    ],
  },
  {
    slug: 'protesis-parcial',
    titulo: 'Prótesis Parcial Acrílica',
    descripcion:
      'Para reemplazar desde 1 diente hasta varios, conservando los dientes naturales que tienes. La opción más económica para empezar.',
    grupos: [
      {
        items: [
          { servicio: '1 a 2 dientes (superior o inferior)', precio: 'desde $250.000' },
          { servicio: '3 a 5 dientes (superior o inferior)', precio: 'desde $420.000' },
          { servicio: 'Más de 5 dientes', precio: 'desde $500.000' },
          { servicio: 'Alto impacto — 1 a 5 dientes', precio: 'desde $540.000' },
          { servicio: 'Con base metálica', precio: 'desde $980.000' },
        ],
      },
      {
        titulo: 'Provisionales',
        items: [
          { servicio: 'Provisional acrílico', precio: 'desde $120.000' },
          { servicio: 'Provisional acrílico alto impacto', precio: 'desde $670.000' },
        ],
      },
    ],
  },
  {
    slug: 'protesis-flexible',
    titulo: 'Prótesis Flexible',
    descripcion:
      'La opción más cómoda y estética: se adapta a la encía y no usa ganchos metálicos visibles. Ideal si buscas naturalidad.',
    grupos: [
      {
        items: [
          { servicio: '1 a 2 dientes (superior o inferior)', precio: 'desde $450.000' },
          { servicio: '3 a 5 dientes (superior o inferior)', precio: 'desde $570.000' },
          { servicio: 'Más de 5 dientes', precio: 'desde $720.000' },
        ],
      },
    ],
  },
  {
    slug: 'rebases-reparaciones',
    titulo: 'Rebases y Reparaciones',
    descripcion:
      '¿Tu prótesis actual está suelta, fracturada o incómoda? En muchos casos se puede recuperar sin fabricar una nueva.',
    nota: 'El rebase reajusta la base de la prótesis cuando está suelta o hubo cambios en la encía.',
    grupos: [
      {
        items: [
          { servicio: 'Rebase simple', precio: 'desde $96.000' },
          { servicio: 'Rebase complejo', precio: 'desde $190.000' },
          { servicio: 'Reparación simple', precio: 'desde $72.000' },
          { servicio: 'Reparación compleja', precio: 'previa valoración' },
        ],
      },
    ],
  },
  {
    slug: 'placas-protectores',
    titulo: 'Placas, Retenedores y Protectores',
    descripcion:
      'Placas para el bruxismo (desgaste nocturno), retenedores, protectores deportivos personalizados y ortodoncia removible.',
    nota: 'Solo ortodoncia removible — no realizamos ortodoncia fija (brackets).',
    grupos: [
      {
        items: [
          { servicio: 'Placa Exxis transparente', precio: 'desde $100.000' },
          { servicio: 'Placa de bruxismo — férula acrílica', precio: 'desde $200.000' },
          { servicio: 'Placa neuromiorelajante', precio: 'desde $150.000' },
          { servicio: 'Protector bucal', precio: 'desde $100.000' },
          { servicio: 'Protector deportivo personalizado', precio: 'desde $150.000' },
          { servicio: 'Ortodoncia / ortopedia removible', precio: 'desde $120.000' },
          { servicio: 'Retenedores', precio: 'según valoración' },
        ],
      },
    ],
  },
  {
    slug: 'estetica-dental',
    titulo: 'Estética Dental',
    descripcion: 'Servicios complementarios para el cuidado de tu sonrisa.',
    grupos: [
      {
        items: [
          { servicio: 'Limpieza dental preventiva', precio: 'desde $85.000' },
          { servicio: 'Limpieza preventiva y profunda', precio: 'desde $100.000' },
          { servicio: 'Placas de blanqueamiento', precio: 'desde $70.000' },
          { servicio: 'Kit completo de blanqueamiento', precio: 'desde $100.000' },
        ],
      },
    ],
  },
];

// ============================================================================
// Valoración, pagos, cobertura
// ============================================================================

export const VALORACION = {
  sede: { precio: '$15.000', lugar: 'en nuestra sede de Itagüí' },
  domicilio: { precio: '$30.000', lugar: 'en tu casa (Área Metropolitana)' },
  notaReembolso: 'El valor de la valoración se reembolsa al finalizar el servicio.',
} as const;

export const PLANES_PAGO = [
  { nombre: 'Pago único', detalle: '100% al iniciar' },
  { nombre: 'Dos cuotas', detalle: '50% al iniciar + 50% al finalizar' },
  { nombre: 'Tres cuotas', detalle: '50% al iniciar + 30% intermedio + 20% al finalizar' },
] as const;

export const COBERTURA = [
  { municipio: 'Medellín', domicilio: true },
  { municipio: 'Envigado', domicilio: true },
  { municipio: 'Sabaneta', domicilio: true },
  { municipio: 'Itagüí', domicilio: true },
  { municipio: 'La Estrella', domicilio: true },
  { municipio: 'Caldas', domicilio: true },
  { municipio: 'Bello', domicilio: false },
  { municipio: 'Copacabana', domicilio: false },
  { municipio: 'Girardota', domicilio: false },
  { municipio: 'Barbosa', domicilio: false },
] as const;

export const EQUIPO = {
  nombre: 'Santiago Andrés Botero',
  titulo: 'Técnico Laboratorista Dental',
  experiencia: '25 años de experiencia',
  institucion: 'Academia Antioqueña de Laboratorio Dental (1999)',
  distincion: 'Mención de honor por excelencia técnica, calidad humana y compromiso',
} as const;

/**
 * Servicios que DentiHouse NO realiza (es laboratorio, no clínica).
 * Transparencia clave para generar confianza y cumplir normativa.
 */
export const NO_HACEMOS = [
  { servicio: 'Extracciones dentales', razon: 'Es un procedimiento clínico. Te recomendamos acudir a un odontólogo.' },
  { servicio: 'Implantes dentales', razon: 'Es un procedimiento quirúrgico que realiza un especialista en implantología.' },
  { servicio: 'Endodoncia (conductos)', razon: 'Requiere equipamiento clínico especializado.' },
  { servicio: 'Ortodoncia fija (brackets)', razon: 'Solo ofrecemos ortodoncia removible.' },
  { servicio: 'Coronas', razon: 'Requieren atención de un odontólogo clínico.' },
] as const;
