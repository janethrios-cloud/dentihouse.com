# DentiHouse — dentihouse.com

Sitio web de **DentiHouse**, laboratorio dental en Itagüí, Antioquia.
Prótesis dentales con atención en sede y a domicilio en el Área
Metropolitana de Medellín.

Construido con Next.js 15 + Tailwind CSS 4. Contenido basado en la
Base de Conocimiento v4.2 (documento maestro).

## Estructura

| Ruta | Qué es |
|---|---|
| `/` | Home: propuesta de valor, sede vs. domicilio, servicios, diferenciales |
| `/servicios` | Catálogo completo con precios «desde» |
| `/valoracion` | Cómo agendar, precios de valoración, cobertura por municipio |
| `/nosotros` | Santiago (25 años de exp.), la sede, transparencia (qué NO hacemos) |
| `/privacidad` | Política de privacidad (requisito para anuncios Meta/TikTok) |
| `/terminos` | Términos, garantía y condiciones |

Todos los datos del negocio (WhatsApp, dirección, precios, cobertura)
viven en **`lib/negocio.ts`** — para actualizar un precio o el número
de WhatsApp solo se edita ese archivo.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run typecheck  # verificación de tipos
```

## Lanzamiento (pasos para Janeth)

1. **Vercel**: importar este repo en vercel.com → Add New Project → Deploy
   (no requiere configuración extra).
2. **Dominios en Vercel**: en el proyecto → Settings → Domains, agregar
   `dentihouse.com`, `www.dentihouse.com` y `dentihouses.com`
   (este último con "Redirect to dentihouse.com").
3. **DNS en Namecheap** (para cada dominio → Advanced DNS):
   - Registro `A` → Host `@` → Valor `76.76.21.21`
   - Registro `CNAME` → Host `www` → Valor `cname.vercel-dns.com`
4. Esperar propagación (minutos a pocas horas) y verificar que
   `dentihouse.com` carga el sitio nuevo con candado HTTPS.

## Pendientes

- [ ] Confirmar WhatsApp oficial (documento menciona 3043510952 y 3022521681)
- [ ] Confirmar dirección exacta (Calle 50a # 48-27 vs Calle 50 # 48-38)
- [ ] Fotos reales: Santiago, la sede, el laboratorio, la unidad portátil
- [ ] Crear Google Business Profile (Maps) — prioridad #1 de SEO local
- [ ] Pixel de Meta + GA4 cuando se creen las cuentas publicitarias
- [ ] Testimonios reales de pacientes (con autorización escrita)
