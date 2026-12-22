export interface RouteService {
  id: string;
  code: string;
  name: string;
  directionSummary: string;
  description: string;
  weekdayHours: string;
  weekendHours: string;
  frequency: string;
  highlights: string[];
  outboundStreets: string[];
  returnStreets: string[];
  outboundPath: [number, number][];
  returnPath: [number, number][];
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

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const siteConfig = {
  company: {
    name: "Transportes Cordillera Limitada",
    shortName: "Transportes Cordillera",
    systemName: "Trans O’Higgins",
    region: "Región del Libertador General Bernardo O’Higgins, Chile",
    city: "Rancagua",
    streetAddress: "Camino San Ramón 5804",
    tagline: "Conectamos personas, acercamos comunidades",
    copyright: "© 2026 Transportes Cordillera Limitada. Todos los derechos reservados.",
    logo: {
      /** Ruta opcional a logotipo personalizado (ej: "/images/logo-cordillera.jpg"). Si es null, se usa el isotipo SVG institucional. */
      imageUrl: `${basePath}/images/logo-cordillera.jpg` as string | null,
      alt: "Logotipo oficial de Transportes Cordillera Limitada",
    },
  },

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://transportescordillera.cl",
    title: "Transportes Cordillera Limitada | Recorridos 601, 602 y 603 – Trans O’Higgins",
    description:
      "Sitio web institucional de Transportes Cordillera Limitada, empresa operadora de los recorridos 601, 602 y 603 del sistema de transporte público Trans O’Higgins en Rancagua, Región de O’Higgins, Chile.",
    keywords: [
      "Transportes Cordillera Limitada",
      "Trans O’Higgins",
      "Recorridos 600",
      "Recorrido 601",
      "Recorrido 602",
      "Recorrido 603",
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
      src: `${basePath}/images/hero-bus.jpg`,
      alt: "Bus de transporte público urbano circulando por una avenida de Rancagua con la cordillera de fondo",
    },
    community: {
      src: `${basePath}/images/community-bus.jpg`,
      alt: "Pasajeros abordando un bus de transporte público urbano en un paradero de la ciudad",
    },
    comfort: {
      src: `${basePath}/images/interior-bus.jpg`,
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
    badge: "Operador oficial · Recorridos 601, 602 y 603 · Trans O’Higgins",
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
    eyebrow: "Servicios 601, 602 y 603 · Trans O’Higgins",
    title: "Recorridos 600: conectando Oriente y Poniente",
    description:
      "Transportes Cordillera Limitada es responsable de la operación de los recorridos 601, 602 y 603 del sistema Trans O’Higgins, servicios que conectan distintos sectores de Rancagua mediante trazados Oriente-Poniente.",
    fares: {
      updatedLabel: "Tarifas de referencia (Trans O’Higgins)",
      general: "$580",
      senior: "$290",
      student: "$190",
    },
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
    services: [
      {
        id: "servicio-601",
        code: "601",
        name: "Hospital – 25 de Febrero – Promaucaes",
        directionSummary: "Oriente ↔ Poniente · Sistema Trans O’Higgins",
        description:
          "Conecta el sector Promaucaes y 25 de Febrero con ejes céntricos, Alameda y el Hospital Regional de Rancagua.",
        weekdayHours: "07:00 a 21:30 hrs",
        weekendHours: "08:00 a 21:00 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["Hospital Regional", "25 de Febrero", "Promaucaes"],
        outboundStreets: [
          "Camino San Ramón",
          "Av. Miguel Ramírez",
          "Alameda Libertador Bernardo O’Higgins",
          "Av. España",
          "25 de Febrero",
          "Hospital Regional de Rancagua",
        ],
        returnStreets: [
          "Hospital Regional de Rancagua",
          "25 de Febrero",
          "Av. España",
          "Alameda Libertador Bernardo O’Higgins",
          "Av. Miguel Ramírez",
          "Camino San Ramón",
        ],
        outboundPath: [
          [-34.1652, -70.6985],
          [-34.1685, -70.7180],
          [-34.1704, -70.7365],
          [-34.1712, -70.7485],
          [-34.1645, -70.7615],
          [-34.1592, -70.7685],
        ],
        returnPath: [
          [-34.1592, -70.7685],
          [-34.1658, -70.7602],
          [-34.1725, -70.7470],
          [-34.1715, -70.7350],
          [-34.1695, -70.7170],
          [-34.1652, -70.6985],
        ],
        outboundMapUrl: process.env.NEXT_PUBLIC_ROUTE_1_OUTBOUND_URL || null,
        returnMapUrl: process.env.NEXT_PUBLIC_ROUTE_1_RETURN_URL || null,
        interactiveMapUrl: process.env.NEXT_PUBLIC_ROUTE_1_MAP_URL || null,
        isConfigured: true,
      },
      {
        id: "servicio-602",
        code: "602",
        name: "El Tropezón – Hospital FUSAT",
        directionSummary: "Oriente ↔ Poniente · Sistema Trans O’Higgins",
        description:
          "Servicio urbano que enlaza el sector El Tropezón y Camino San Ramón con el centro de Rancagua y Hospital FUSAT.",
        weekdayHours: "07:00 a 21:30 hrs",
        weekendHours: "08:00 a 21:00 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["El Tropezón", "La Cruz / Victoria", "Hospital FUSAT"],
        outboundStreets: [
          "Camino San Ramón",
          "Edmundo Cabezas",
          "Av. La Compañía",
          "Alameda Libertador Bernardo O’Higgins",
          "Av. Victoria",
          "Hospital FUSAT",
        ],
        returnStreets: [
          "Hospital FUSAT",
          "Av. Victoria",
          "Alameda Libertador Bernardo O’Higgins",
          "Av. La Compañía",
          "Edmundo Cabezas",
          "Camino San Ramón",
        ],
        outboundPath: [
          [-34.1652, -70.6985],
          [-34.1610, -70.7155],
          [-34.1635, -70.7310],
          [-34.1702, -70.7420],
          [-34.1768, -70.7530],
          [-34.1815, -70.7595],
        ],
        returnPath: [
          [-34.1815, -70.7595],
          [-34.1755, -70.7515],
          [-34.1712, -70.7405],
          [-34.1645, -70.7295],
          [-34.1622, -70.7145],
          [-34.1652, -70.6985],
        ],
        outboundMapUrl: process.env.NEXT_PUBLIC_ROUTE_2_OUTBOUND_URL || null,
        returnMapUrl: process.env.NEXT_PUBLIC_ROUTE_2_RETURN_URL || null,
        interactiveMapUrl: process.env.NEXT_PUBLIC_ROUTE_2_MAP_URL || null,
        isConfigured: true,
      },
      {
        id: "servicio-603",
        code: "603",
        name: "San Ramón – Las Cumbres – Nuevo Horizonte",
        directionSummary: "Oriente ↔ Poniente · Sistema Trans O’Higgins",
        description:
          "Recorrido troncal entre Camino San Ramón, áreas residenciales de Las Cumbres, Baquedano y el sector Nuevo Horizonte.",
        weekdayHours: "07:00 a 21:30 hrs",
        weekendHours: "08:00 a 21:00 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["Camino San Ramón", "Las Cumbres", "Nuevo Horizonte"],
        outboundStreets: [
          "Camino San Ramón",
          "Eduardo Frei Montalva",
          "Av. Baquedano",
          "Alameda Libertador Bernardo O’Higgins",
          "Las Cumbres",
          "Nuevo Horizonte",
        ],
        returnStreets: [
          "Nuevo Horizonte",
          "Las Cumbres",
          "Alameda Libertador Bernardo O’Higgins",
          "Av. Baquedano",
          "Eduardo Frei Montalva",
          "Camino San Ramón",
        ],
        outboundPath: [
          [-34.1652, -70.6985],
          [-34.1730, -70.7130],
          [-34.1782, -70.7295],
          [-34.1710, -70.7425],
          [-34.1758, -70.7610],
          [-34.1830, -70.7720],
        ],
        returnPath: [
          [-34.1830, -70.7720],
          [-34.1745, -70.7595],
          [-34.1722, -70.7410],
          [-34.1795, -70.7280],
          [-34.1742, -70.7115],
          [-34.1652, -70.6985],
        ],
        outboundMapUrl: process.env.NEXT_PUBLIC_ROUTE_3_OUTBOUND_URL || null,
        returnMapUrl: process.env.NEXT_PUBLIC_ROUTE_3_RETURN_URL || null,
        interactiveMapUrl: process.env.NEXT_PUBLIC_ROUTE_3_MAP_URL || null,
        isConfigured: true,
      },
    ] as RouteService[],
    /**
     * URL opcional embebida de Google My Maps si se desea habilitar además del mapa Leaflet integrado.
     */
    mapEmbedUrl: process.env.NEXT_PUBLIC_ROUTES_MAP_EMBED_URL || null,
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
        handleLabel: "Transportes Cordillera · La 600",
        description: "Avisos institucionales, novedades de la operación y comunicación con la comunidad.",
        url:
          process.env.NEXT_PUBLIC_FACEBOOK_URL ||
          "https://www.facebook.com/share/1ELUBvR9BU/?mibextid=wwXIfr",
        ctaLabel: "Visitar Facebook",
      },
      {
        id: "instagram",
        name: "Instagram",
        handleLabel: "@la600rancagua",
        description: "Información visual, campañas de convivencia vial y actualizaciones del servicio.",
        url:
          process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
          "https://www.instagram.com/la600rancagua?cnvx=MW9xdjJ1MGgwcjU1aA%3D%3D&utm_source=qr",
        ctaLabel: "Visitar Instagram",
      },
      {
        id: "whatsapp",
        name: "WhatsApp Business",
        handleLabel: "+56 9 3192 7571",
        description: "Atención directa y rápida para consultas generales de nuestros pasajeros.",
        url:
          process.env.NEXT_PUBLIC_WHATSAPP_URL ||
          "https://wa.me/569319275716?text=Hola%2C%20me%20comunico%20desde%20el%20sitio%20web%20de%20Transportes%20Cordillera%20Limitada.",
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
    socialFeedEmbedUrl: process.env.NEXT_PUBLIC_SOCIAL_FEED_EMBED_URL || null,
  },

  contact: {
    eyebrow: "Atención al pasajero",
    title: "Contacto institucional",
    description:
      "¿Tienes una consulta, sugerencia o requieres información sobre nuestros servicios? Escríbenos a través del formulario o utiliza nuestros canales oficiales.",
    officeAddress: {
      label: "Dirección de oficinas",
      value:
        process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
        "Camino San Ramón 5804, Rancagua",
      placeholder: "Por confirmar — Configurable en site.config.ts",
    } as ContactField,
    phone: {
      label: "Teléfono institucional",
      value: process.env.NEXT_PUBLIC_CONTACT_PHONE || "72 2 234197",
      placeholder: "Por confirmar — Configurable en site.config.ts",
      hrefPrefix: "tel:",
    } as ContactField,
    email: {
      label: "Correo electrónico",
      value:
        process.env.NEXT_PUBLIC_CONTACT_EMAIL || "transcordillera@gmail.com",
      placeholder: "Por confirmar — Configurable en site.config.ts",
      hrefPrefix: "mailto:",
    } as ContactField,
    hours: {
      label: "Horarios de atención",
      value:
        process.env.NEXT_PUBLIC_OFFICE_HOURS ||
        "Lunes a Viernes de 09:00 a 18:00 hrs",
      placeholder: "Por confirmar — Configurable en site.config.ts",
    } as ContactField,
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "569319275716",
  },
} as const;
