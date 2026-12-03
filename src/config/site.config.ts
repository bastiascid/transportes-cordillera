export interface RouteService {
  id: string;
  code: string;
  name: string;
  directionSummary: string;
  description: string;
  outboundMapUrl: string | null;
  returnMapUrl: string | null;
  interactiveMapUrl: string | null;
  isConfigured: boolean;
}

export interface SocialNetwork {
  id: "facebook" | "instagram" | "whatsapp" | "youtube";
  name: string;
  handleLabel: string;
  description: string;
  url: string | null;
  ctaLabel: string;
}

export interface ContactField {
  label: string;
  value: string | null;
  placeholder: string;
  hrefPrefix?: string;
}

export const siteConfig = {
  company: {
    name: "Transportes Cordillera Limitada",
    shortName: "Transportes Cordillera",
    systemName: "Trans O’Higgins",
    region: "Región del Libertador General Bernardo O’Higgins, Chile",
    city: "Rancagua",
    tagline: "Conectamos personas, acercamos comunidades",
    copyright: "© 2026 Transportes Cordillera Limitada. Todos los derechos reservados.",
    logo: {
      /** Ruta opcional a logotipo personalizado (ej: "/images/logo.svg"). Si es null, se usa el isotipo SVG institucional. */
      imageUrl: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/logo-cordillera.jpg` as string | null,
      alt: "Logotipo oficial de Transportes Cordillera Limitada",
    },
  },

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://transportescordillera.cl",
    title: "Transportes Cordillera Limitada | Recorridos 600 – Trans O’Higgins",
    description:
      "Sitio web institucional de Transportes Cordillera Limitada, empresa operadora de los recorridos 600 del sistema de transporte público Trans O’Higgins en la Región de O’Higgins, Chile.",
    keywords: [
      "Transportes Cordillera Limitada",
      "Trans O’Higgins",
      "Recorridos 600",
      "transporte público Rancagua",
      "buses urbanos Rancagua",
      "Región de O’Higgins",
      "movilidad urbana Chile",
    ],
    locale: "es_CL",
  },

  colors: {
    primaryDark: "#0B2545",
    primaryMedium: "#134E8E",
    primaryLight: "#EBF3FC",
    surfaceWhite: "#FFFFFF",
    surfaceLight: "#F4F7FA",
    accent: "#F59E0B",
    accentHover: "#D97706",
  },

  images: {
    heroBus: {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-bus.jpg`,
      alt: "Bus de transporte público urbano circulando por una avenida de Rancagua con la cordillera de fondo",
    },
    community: {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/community-bus.jpg`,
      alt: "Pasajeros abordando un bus de transporte público urbano en un paradero de la ciudad",
    },
    comfort: {
      src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/interior-bus.jpg`,
      alt: "Interior limpio, luminoso y cómodo de un bus de transporte público urbano",
    },
  },

  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Nuestra misión", href: "#mision" },
    { label: "Recorridos 600", href: "#recorridos" },
    { label: "Compromiso con la comunidad", href: "#compromiso" },
    { label: "Contacto", href: "#contacto" },
  ],

  hero: {
    badge: "Operador oficial · Recorridos 600 · Trans O’Higgins",
    title: "Conectamos personas, acercamos comunidades",
    subtitle:
      "En Transportes Cordillera trabajamos día a día para conectar a las personas, facilitando sus desplazamientos mediante un servicio de transporte público cercano, cómodo y comprometido con la comunidad.",
    primaryCta: {
      label: "Conoce nuestros recorridos",
      href: "#recorridos",
    },
    secondaryCta: {
      label: "Conoce nuestra empresa",
      href: "#nosotros",
    },
  },

  history: {
    eyebrow: "Nuestra historia",
    title: "Una historia conectando a nuestra comunidad",
    paragraphs: [
      "Transportes Cordillera Limitada nace con el propósito de contribuir al desarrollo del transporte público en la Región de O’Higgins, entendiendo que conectar personas significa mucho más que trasladarlas de un lugar a otro.",
      "Nuestra labor está orientada a facilitar la movilidad cotidiana de las personas, acercando sus hogares a sus lugares de trabajo, establecimientos educacionales, centros de salud, comercio y espacios de encuentro.",
      "A través de los años, nuestro compromiso ha estado enfocado en brindar un servicio de transporte público que priorice la comodidad, la conectividad y la atención a nuestros pasajeros, formando parte de la vida diaria de miles de personas.",
    ],
  },

  missionAndValues: {
    eyebrow: "Propósito institucional",
    title: "Nuestra misión y valores",
    missionTitle: "Nuestra Misión",
    missionText:
      "Conectar a las personas a través de un servicio de transporte público comprometido con la comodidad, la seguridad, la accesibilidad y la calidad de atención, contribuyendo a mejorar la movilidad y calidad de vida de las comunidades.",
    values: [
      {
        id: "compromiso",
        title: "Compromiso con las personas",
        description: "Ponemos a cada pasajero en el centro de nuestra operación diaria.",
        icon: "Users" as const,
      },
      {
        id: "responsabilidad",
        title: "Responsabilidad",
        description: "Cumplimos nuestra labor con seriedad, transparencia y vocación de servicio.",
        icon: "CheckCircle2" as const,
      },
      {
        id: "seguridad",
        title: "Seguridad",
        description: "Promovemos una conducción y operación responsable en cada trayecto.",
        icon: "ShieldCheck" as const,
      },
      {
        id: "comodidad",
        title: "Comodidad",
        description: "Cuidamos cada detalle para ofrecer un viaje grato y confortable.",
        icon: "Armchair" as const,
      },
      {
        id: "cercania",
        title: "Cercanía con la comunidad",
        description: "Acompañamos la vida cotidiana de los distintos sectores de la ciudad.",
        icon: "HeartHandshake" as const,
      },
      {
        id: "calidad",
        title: "Calidad de servicio",
        description: "Trabajamos de forma continua para elevar el estándar de atención.",
        icon: "Award" as const,
      },
    ],
  },

  routes: {
    eyebrow: "Servicios 600 · Trans O’Higgins",
    title: "Recorridos 600: conectando Oriente y Poniente",
    description:
      "Transportes Cordillera Limitada es responsable de la operación de los recorridos 600 del sistema Trans O’Higgins, servicios que conectan distintos sectores de la ciudad mediante trazados Oriente-Poniente.",
    coverageSectors: [
      "Edmundo Cabezas",
      "San Ramón",
      "Eduardo Frei Montalva",
      "La Compañía",
      "Baquedano",
      "Camino San Ramón",
      "Avenida Miguel Ramírez",
      "Alameda",
    ],
    /**
     * Estructura preparada para incorporar los recorridos oficiales confirmados
     * y sus enlaces de ida, regreso y mapa sin inventar códigos ni horarios.
     */
    services: [
      {
        id: "servicio-600-1",
        code: "Serie 600",
        name: "Recorrido 600 — Trazado Oriente-Poniente (Configurable)",
        directionSummary: "Conexión Oriente ↔ Poniente · Sistema Trans O’Higgins",
        description:
          "Espacio preparado para incorporar la identificación oficial del servicio, detalle de calles y enlaces directos de ida y regreso.",
        outboundMapUrl: process.env.NEXT_PUBLIC_ROUTE_1_OUTBOUND_URL || null,
        returnMapUrl: process.env.NEXT_PUBLIC_ROUTE_1_RETURN_URL || null,
        interactiveMapUrl: process.env.NEXT_PUBLIC_ROUTE_1_MAP_URL || null,
        isConfigured: Boolean(process.env.NEXT_PUBLIC_ROUTE_1_OUTBOUND_URL),
      },
      {
        id: "servicio-600-2",
        code: "Serie 600",
        name: "Recorrido 600 — Variante / Servicio Adicional (Configurable)",
        directionSummary: "Conexión Oriente ↔ Poniente · Sistema Trans O’Higgins",
        description:
          "Espacio preparado para agregar variantes o servicios confirmados de la serie 600 con sus enlaces oficiales de consulta.",
        outboundMapUrl: process.env.NEXT_PUBLIC_ROUTE_2_OUTBOUND_URL || null,
        returnMapUrl: process.env.NEXT_PUBLIC_ROUTE_2_RETURN_URL || null,
        interactiveMapUrl: process.env.NEXT_PUBLIC_ROUTE_2_MAP_URL || null,
        isConfigured: Boolean(process.env.NEXT_PUBLIC_ROUTE_2_OUTBOUND_URL),
      },
      {
        id: "servicio-600-3",
        code: "Serie 600",
        name: "Recorrido 600 — Servicio Complementario (Configurable)",
        directionSummary: "Conexión Oriente ↔ Poniente · Sistema Trans O’Higgins",
        description:
          "Espacio preparado para integrar futuros servicios o actualizaciones oficiales del trazado Oriente-Poniente.",
        outboundMapUrl: process.env.NEXT_PUBLIC_ROUTE_3_OUTBOUND_URL || null,
        returnMapUrl: process.env.NEXT_PUBLIC_ROUTE_3_RETURN_URL || null,
        interactiveMapUrl: process.env.NEXT_PUBLIC_ROUTE_3_MAP_URL || null,
        isConfigured: Boolean(process.env.NEXT_PUBLIC_ROUTE_3_OUTBOUND_URL),
      },
    ] as RouteService[],
    /**
     * URL embebida de Google Maps (ej. Google My Maps con los trazados oficiales).
     * Por defecto muestra una vista general de Rancagua, Región de O'Higgins.
     */
    mapEmbedUrl:
      process.env.NEXT_PUBLIC_ROUTES_MAP_EMBED_URL ||
      "https://www.google.com/maps?q=Rancagua,+O'Higgins,+Chile&z=13&output=embed",
  },

  commitment: {
    eyebrow: "Compromiso con nuestros pasajeros",
    title: "Nuestro compromiso es conectar vidas",
    subtitle:
      "Cada viaje representa una historia, un encuentro o una meta diaria. Por eso orientamos nuestra gestión en cuatro pilares fundamentales.",
    pillars: [
      {
        id: "conectividad",
        title: "Conectividad",
        description: "Acercamos distintos sectores de la ciudad.",
        icon: "Route" as const,
      },
      {
        id: "comodidad",
        title: "Comodidad",
        description: "Buscamos entregar una experiencia de viaje confortable.",
        icon: "Armchair" as const,
      },
      {
        id: "seguridad",
        title: "Seguridad",
        description: "Promovemos una operación responsable.",
        icon: "ShieldCheck" as const,
      },
      {
        id: "servicio",
        title: "Servicio",
        description: "Trabajamos pensando en las necesidades de nuestros pasajeros.",
        icon: "HeartHandshake" as const,
      },
    ],
  },

  social: {
    eyebrow: "Canales digitales",
    title: "Conéctate con Transportes Cordillera",
    description:
      "Mantente informado sobre novedades del servicio, avisos a la comunidad y canales de atención a través de nuestras redes sociales oficiales.",
    networks: [
      {
        id: "facebook",
        name: "Facebook",
        handleLabel: "Página oficial (Configurable)",
        description: "Avisos institucionales, novedades de la operación y comunicación con la comunidad.",
        url: process.env.NEXT_PUBLIC_FACEBOOK_URL || null,
        ctaLabel: "Visitar Facebook",
      },
      {
        id: "instagram",
        name: "Instagram",
        handleLabel: "Perfil oficial (Configurable)",
        description: "Información visual, campañas de convivencia vial y actualizaciones del servicio.",
        url: process.env.NEXT_PUBLIC_INSTAGRAM_URL || null,
        ctaLabel: "Visitar Instagram",
      },
      {
        id: "whatsapp",
        name: "WhatsApp Business",
        handleLabel: "Canal de consultas (Configurable)",
        description: "Atención directa y rápida para consultas generales de nuestros pasajeros.",
        url: process.env.NEXT_PUBLIC_WHATSAPP_URL || null,
        ctaLabel: "Escribir por WhatsApp",
      },
      {
        id: "youtube",
        name: "YouTube",
        handleLabel: "Canal oficial (Opcional / Configurable)",
        description: "Cápsulas informativas, novedades institucionales y material audiovisual.",
        url: process.env.NEXT_PUBLIC_YOUTUBE_URL || null,
        ctaLabel: "Visitar YouTube",
      },
    ] as SocialNetwork[],
    /**
     * URL opcional de embed de feed social (Instagram o Facebook Page Plugin)
     */
    socialFeedEmbedUrl: process.env.NEXT_PUBLIC_SOCIAL_FEED_EMBED_URL || null,
  },

  contact: {
    eyebrow: "Atención al pasajero",
    title: "Contacto institucional",
    description:
      "¿Tienes una consulta, sugerencia o requieres información sobre nuestros servicios? Escríbenos a través del formulario o utiliza nuestros canales oficiales.",
    officeAddress: {
      label: "Dirección de oficinas",
      value: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || null,
      placeholder: "Por confirmar — Configurable en site.config.ts",
    } as ContactField,
    phone: {
      label: "Teléfono institucional",
      value: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
      placeholder: "Por confirmar — Configurable en site.config.ts",
      hrefPrefix: "tel:",
    } as ContactField,
    email: {
      label: "Correo electrónico",
      value: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
      placeholder: "Por confirmar — Configurable en site.config.ts",
      hrefPrefix: "mailto:",
    } as ContactField,
    hours: {
      label: "Horarios de atención",
      value: process.env.NEXT_PUBLIC_OFFICE_HOURS || null,
      placeholder: "Por confirmar — Configurable en site.config.ts",
    } as ContactField,
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null,
  },
} as const;
