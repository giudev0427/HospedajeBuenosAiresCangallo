# Hospedaje Buenos Aires — Sitio web

Página web profesional y responsive para **Hospedaje Buenos Aires**
(Av. Argentina 427, Cangallo, Ayacucho, Perú). Objetivo principal:
convertir visitas en reservas directas por WhatsApp (+51 925 771 480).

## Stack

Stack principal (frontend):

- [React 19](https://react.dev) + [TypeScript 6](https://www.typescriptlang.org/)
- [Vite 8](https://vitejs.dev) con [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)
- [Tailwind CSS v4](https://tailwindcss.com) (CSS-first, sin `tailwind.config.js`) + [@tailwindcss/vite](https://www.npmjs.com/package/@tailwindcss/vite)
- Íconos SVG inline propios (sin librería externa)
- Google Fonts: Inter + Playfair Display

Herramientas de calidad:

- [oxlint](https://oxc.rs/docs/guide/usage/linter/oxlint.html) — linter (script `npm run lint`)
- [puppeteer-core](https://pptr.dev) — verificación automatizada en navegador (`scripts/verify.mjs`)
- [@types/node](https://www.npmjs.com/package/@types/node) — tipos para el entorno de Node

Entorno:

- [Node.js](https://nodejs.org) v18+ con npm (gestor de paquetes)

## Clonar y abrir el proyecto en local

Requisitos: [Node.js](https://nodejs.org) (v18 o superior) y npm.

```bash
# 1. Clona el repositorio
git clone https://github.com/giudev0427/HospedajeBuenosAiresCangallo.git

# 2. Entra en la carpeta del proyecto
cd HospedajeBuenosAiresCangallo

# 3. Instala las dependencias
npm install

# 4. Arranca el servidor de desarrollo
npm run dev
```

Abre en el navegador: **http://localhost:5173**

## Comandos

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo → http://localhost:5173
npm run build      # compila producción en dist/
npm run preview    # previsualiza el build
npm run lint       # oxlint (sin errores exigidos)
```

## Estructura

```
├── index.html                  # SEO, Open Graph, Schema.org LodgingBusiness
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── cangallo/           # 12 fotos reales de Cangallo/Ayacucho (Wikimedia Commons)
│       └── hospedaje/          # ← coloca aquí las fotos reales del hospedaje
└── src/
    ├── config/site.ts          # ÚNICA fuente de datos del negocio
    ├── lib/whatsapp.ts         # whatsappUrl(message) + mensajes predefinidos
    ├── lib/cn.ts               # helper para combinar clases
    ├── data/                   # rooms, services, gallery, places, photoSources
    └── components/             # Header, Hero, About, Rooms, Services, Gallery,
                                # Discover, ReservationCTA, Location, FacebookCTA,
                                # Contact, Footer, WhatsAppFloat, etc.
```

## Configuración central

Todo lo referente al negocio (nombre, teléfono, dirección, enlaces, mensajes,
SEO) vive en **`src/config/site.ts`**. Cambia ahí un dato y se actualiza en toda
la web.

## Añadir contenido real

### Fotos del hospedaje
1. Coloca los archivos en `public/images/hospedaje/`.
2. Actualiza `src/data/gallery.ts` (categoría `hospedaje`): pon `isPlaceholder: false`
   y la ruta `/images/hospedaje/<archivo>`. Mientras un archivo no exista, el
   componente `PlaceholderImage` muestra un placeholder elegante automáticamente.

### Habitaciones y servicios
- `src/data/rooms.ts` y `src/data/services.ts` ya están preparados: añade los
  objetos (nombre, descripción, imagen, etc.) y las tarjetas se generan solas.
  Hasta entonces se muestra un estado "elegante" con CTA de consulta por WhatsApp.

### Descubre Cangallo
`src/data/places.ts` contiene las tarjetas verificadas de atractivos cercanos.

### Atribución de fotos
Las fotos reales provienen de Wikimedia Commons con licencias CC. Los créditos
están registrados en `src/data/photoSources.ts` y se muestran en la galería
(sección "Créditos de fotografía"). No elimines los créditos.

## SEO pendiente

- `index.html` usa dominio placeholder `https://hospedajebuenosaires.example.com/`
  en canonical/Open Graph. Sustitúyelo por el dominio real cuando exista.
- Las coordenadas de Schema.org apuntan a la ciudad de Cangallo (referencia).

## Verificación automática

`scripts/verify.mjs` abre el sitio con Chrome headless en varios viewports,
comprueba menú móvil, galería/lightbox y errores de consola. Ejecútalo con el
servidor dev encendido:

```bash
node scripts/verify.mjs
```