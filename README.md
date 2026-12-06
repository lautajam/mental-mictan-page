# Mictan · Mago & Mentalista

Sitio web de **Mictan** (Lautaro J. A. Merino), mago y mentalista. Presenta sus shows, su trayectoria, una galería de fotos y las opiniones de sus clientes, y lleva a quien lo visita directo a WhatsApp para consultar disponibilidad.

![Vista previa del inicio del sitio](docs/preview.jpg)

## Qué incluye

- **Inicio, Sobre mí, Shows, Empresas, Galería, Opiniones y Contacto** en una sola página, con navegación fija arriba.
- **Cuatro propuestas de show** con ficha de detalle en un popup.
- **Galería con visor** a pantalla completa: se pasa de foto en foto con flechas, teclado o deslizando.
- **Carrusel de logos** infinito que se puede arrastrar.
- **Botones y formulario que abren WhatsApp** con el mensaje ya escrito.
- **Mapa de zonas de trabajo** y un truco de mentalismo en el pie de página. En pantallas angostas se abren en popups.
- **Diseño adaptable** a celular, tablet y computadora.
- **SEO básico:** título y descripción, vista previa al compartir el link, `sitemap.xml`, `robots.txt` y datos estructurados para Google.

## Tecnologías

- [Next.js 16](https://nextjs.org) (App Router) y React 19
- TypeScript
- CSS Modules con variables CSS
- Tipografías Playfair Display e Inter, con `next/font`

No usa base de datos ni servicios externos: todo el contenido vive en archivos del proyecto.

## Cómo correrlo

Necesitás [Node.js](https://nodejs.org) 20 o superior.

```bash
pnpm install
pnpm dev
```

Después abrí [http://localhost:3000](http://localhost:3000). Con `npm` funciona igual (`npm install` y `npm run dev`).

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo, con recarga automática |
| `pnpm build` | Genera la versión de producción |
| `pnpm start` | Sirve la versión de producción (hay que correr `build` antes) |
| `pnpm lint` | Revisa el código |

## Cómo cambiar el contenido

No hace falta tocar el código de las secciones. Casi todo se edita en la carpeta `data/`:

| Quiero cambiar… | Archivo |
|---|---|
| Número de WhatsApp, redes, mail, dominio y mensajes de WhatsApp | [`data/config.ts`](data/config.ts) |
| Los shows (títulos y descripciones) | [`data/shows.ts`](data/shows.ts) |
| Las reseñas | [`data/reviews.ts`](data/reviews.ts) |
| Los logos del carrusel de empresas | [`data/companies.ts`](data/companies.ts) |
| El texto de "Sobre mí", del inicio y del formulario | [`sections/`](sections) |

`data/config.ts` está comentado paso a paso y es el archivo más importante. Mientras el link de Facebook siga en `"#"`, el ícono del pie de página no lleva a ningún lado.

### Fotos

Las fotos están en `public/fotos/`. Para cambiar una, se reemplaza el archivo por otro con **el mismo nombre**.

| Archivo | Dónde se ve |
|---|---|
| `portada.*` | Fondo del inicio (horizontal, ~1600 × 900) |
| `retrato.*` | Foto de "Sobre mí" (vertical, ~490 × 612) |
| `galeria/` | Cada imagen de esta carpeta aparece en la galería, ordenada por nombre |

Sirven los formatos `jpg`, `jpeg`, `png` y `webp`. Para que el sitio cargue rápido conviene que cada foto pese menos de 300 KB. Los logos de empresas van en `public/empresas/`.

## Estructura

```
app/            Página, metadatos, íconos, sitemap y robots
sections/       Secciones de la página (Hero, About, Shows, etc.)
components/
  layout/       Barra superior y pie de página
  ui/           Botón, popup, tarjetas, galería y visor
  seo/          Datos estructurados para Google
data/           Textos y configuración editables
lib/            Funciones de ayuda (WhatsApp y lectura de fotos)
types/          Tipos de TypeScript
public/         Fotos, logos y archivos estáticos
docs/           Imagen de vista previa de este README
```

## Publicarlo

El sitio está pensado para [Vercel](https://vercel.com): se conecta el repositorio y se publica solo cada vez que se sube un cambio a `main`. No requiere variables de entorno.

Para usar el dominio propio:

1. Agregarlo en Vercel, en **Settings → Domains**.
2. Si es un `.com.ar`, delegar el dominio desde [nic.ar](https://nic.ar) a los servidores DNS que indique Vercel.
3. Confirmar que `siteUrl` en [`data/config.ts`](data/config.ts) coincida con el dominio principal (hoy, con `www`).
4. Cargar el sitio en [Google Search Console](https://search.google.com/search-console) y enviar `sitemap.xml`.
