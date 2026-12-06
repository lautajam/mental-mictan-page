# Mictan — Landing Page

Landing page para **Mictan**, mago y mentalista. Muestra sus shows, trayectoria, galería y formulario de contacto vía WhatsApp.

## Stack

- **Next.js 16** — App Router, Server + Client Components
- **TypeScript**
- **CSS Modules** + CSS custom properties (tokens de diseño)
- **Playfair Display** (títulos) + **Inter** (cuerpo) vía `next/font`

## Estructura

```
sections/       # Secciones únicas de la página (Hero, About, Shows, etc.)
components/
  ui/           # Componentes reutilizables (Button, Modal, ShowCard, etc.)
  layout/       # Navbar y Footer
data/           # Datos hardcodeados con shape CMS-ready
types/          # Interfaces TypeScript
lib/            # Utilidades (WhatsApp URL builder)
public/         # Assets estáticos
```

## Assets pendientes

Reemplazar los placeholders por los archivos reales en `public/`:

| Archivo | Descripción |
|---|---|
| `portada.jpg` | Imagen de fondo del Hero |
| `foto.jpg` | Foto de retrato (sección Sobre mí) |
| `logo.png` / `logo.svg` | Logo de Mictan |
| `empresas/empresa-{1-6}.svg` | Logos de empresas |
| `galeria/foto-{1-8}.jpg` | Fotos de galería |

## Configuración

Editar `data/config.ts` antes de deploy:

```ts
export const siteConfig = {
  whatsappNumber: "549XXXXXXXXXX", // número real
  googleReviewsUrl: "https://...",  // URL de reseñas de Google
};
```

## Desarrollo

```bash
pnpm install
pnpm dev
```

## Deploy

Conectar el repositorio a [Vercel](https://vercel.com). No requiere configuración adicional.
