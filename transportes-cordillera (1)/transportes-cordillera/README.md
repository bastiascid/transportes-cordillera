# Sitio Web Institucional — Transportes Cordillera Limitada

Sitio web institucional tipo Landing Page corporativa desarrollado para **Transportes Cordillera Limitada**, empresa operadora de los **recorridos 600** del sistema de transporte público **Trans O’Higgins** en la Región del Libertador General Bernardo O’Higgins, Chile.

## Tecnologías utilizadas

- **Next.js (App Router)**
- **React & TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (iconografía moderna y consistente)
- **SEO Técnico integrado**: Metadatos, Open Graph, JSON-LD (`Organization`), `sitemap.xml` y `robots.txt`

## Estructura del proyecto

```text
transportes-cordillera/
├── public/
│   └── images/                # Fotografías de transporte público urbano
├── src/
│   ├── app/
│   │   ├── globals.css        # Paleta corporativa y estilos base
│   │   ├── layout.tsx         # Layout raíz, tipografía, SEO y JSON-LD
│   │   ├── page.tsx           # Landing page institucional completa
│   │   ├── robots.ts          # Generación automática de /robots.txt
│   │   └── sitemap.ts         # Generación automática de /sitemap.xml
│   ├── components/            # Componentes modulares y reutilizables
│   │   ├── BrandLogo.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── HistorySection.tsx
│   │   ├── MissionValuesSection.tsx
│   │   ├── RoutesSection.tsx
│   │   ├── CommitmentSection.tsx
│   │   ├── SocialSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppFloat.tsx
│   └── config/
│       └── site.config.ts     # Configuración centralizada de todo el sitio
├── .env.example               # Plantilla de variables de entorno
└── package.json
```

## Instalación y ejecución local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno (opcional):**
   Copia `.env.example` a `.env.local` y completa los enlaces oficiales:
   ```bash
   cp .env.example .env.local
   ```

3. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. **Compilar para producción:**
   ```bash
   npm run build
   npm run start
   ```

## Configuración centralizada

Toda la información institucional, colores corporativos, fotografías, redes sociales, datos de contacto, recorridos 600 y enlaces de mapas se administran desde:

- [`src/config/site.config.ts`](src/config/site.config.ts)
- Variables de entorno en `.env.local` (ver [`.env.example`](.env.example))

### Cómo actualizar los recorridos 600 y mapas
- Edita el arreglo `routes.services` en `src/config/site.config.ts` para agregar los códigos confirmados, nombres oficiales y descripciones de cada servicio.
- Configura las variables `NEXT_PUBLIC_ROUTE_*_OUTBOUND_URL`, `NEXT_PUBLIC_ROUTE_*_RETURN_URL` y `NEXT_PUBLIC_ROUTE_*_MAP_URL` para activar los botones de ida, regreso y mapa.
- Para el mapa interactivo embebido, define `NEXT_PUBLIC_ROUTES_MAP_EMBED_URL` con la URL de inserción de Google My Maps o del visor oficial.

### Cómo actualizar logotipo y fotografías
- Para usar un logotipo propio en imagen o SVG, colócalo en `public/images/` y actualiza `company.logo.imageUrl` en `src/config/site.config.ts`.
- Las fotografías principales están en `public/images/` (`hero-bus.jpg`, `community-bus.jpg`, `interior-bus.jpg`).

## Despliegue en Vercel

1. Sube este repositorio a GitHub, GitLab o Bitbucket.
2. Importa el proyecto en [Vercel](https://vercel.com/new).
3. Agrega las variables de entorno definidas en `.env.example` dentro de **Settings → Environment Variables**.
4. Haz clic en **Deploy**. Vercel detectará Next.js automáticamente y optimizará imágenes, fuentes y rutas estáticas.
