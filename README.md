# Sitio Web Institucional — Transportes Cordillera Limitada

Sitio web institucional tipo Landing Page corporativa desarrollado para **Transportes Cordillera Limitada**, empresa operadora de los **recorridos 601, 602 y 603** del sistema de transporte público **Trans O’Higgins** en la Región del Libertador General Bernardo O’Higgins, Chile.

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
│   │   ├── RouteMap.tsx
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
   *(En Windows CMD usa `copy .env.example .env.local`; en PowerShell `cp` funciona como alias de `Copy-Item`. Si PowerShell bloquea `npm.ps1`, ejecuta los comandos con `npm.cmd`.)*

3. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. **Compilar para producción (exportación estática):**
   El proyecto está configurado con `output: "export"` en `next.config.ts`, por lo que `npm run build` genera los archivos estáticos en la carpeta `out/` (el comando `npm run start` no aplica a exportaciones estáticas).
   ```bash
   npm run build
   npx serve out
   ```
   *(Si en algún momento necesitas un servidor Node.js con `npm run start`, elimina `output: "export"` de `next.config.ts`.)*

## Configuración centralizada

Toda la información institucional, colores corporativos (`theme`), fotografías, redes sociales (incluyendo `sameAs` en JSON-LD), datos de contacto (incluyendo `streetAddress` en JSON-LD), recorridos 600 y enlaces de mapas se administran desde:

- [`src/config/site.config.ts`](src/config/site.config.ts)
- Variables de entorno en `.env.local` (ver [`.env.example`](.env.example))

> **Nota sobre `NEXT_PUBLIC_BASE_PATH`:** si despliegas bajo una subruta, recuerda anteponer ese prefijo en las rutas de imágenes o adaptar las etiquetas `<img>` para que resuelvan bajo dicha subruta.

### Cómo actualizar los recorridos 601, 602 y 603 y el mapa interactivo
- Los recorridos y sus trazados ya **no dependen de enlaces externos**: el mapa interactivo integrado (OpenStreetMap + Leaflet) y la lista de calles de ida/regreso se muestran directamente dentro de la página.
- Edita el arreglo `routes.services` en `src/config/site.config.ts` para actualizar nombres, horarios, calles (`outboundStreets` / `returnStreets`) y coordenadas del trazado (`outboundPath` / `returnPath`) de cada servicio.
- Opcionalmente, define `NEXT_PUBLIC_ROUTES_MAP_EMBED_URL` en `.env.local` si deseas habilitar además un botón con un visor embebido de Google My Maps.

### Cómo actualizar logotipo y fotografías
- El logotipo oficial de **Cordillera Bus** se encuentra en `public/images/logo-cordillera.jpg` y se configura en `company.logo.imageUrl` dentro de `src/config/site.config.ts`.
- Las fotografías principales están en `public/images/` (`hero-bus.jpg`, `community-bus.jpg`, `interior-bus.jpg`).

## Despliegue en Vercel

1. Sube este repositorio a GitHub, GitLab o Bitbucket.
2. Importa el proyecto en [Vercel](https://vercel.com/new).
3. Agrega las variables de entorno definidas en `.env.example` dentro de **Settings → Environment Variables**.
4. Haz clic en **Deploy**. Vercel detectará Next.js automáticamente y optimizará imágenes, fuentes y rutas estáticas.
