export interface RouteService {
  code: string;
  name: string;
  corridor: string;
  description: string;
  weekdayHours: string;
  weekendHours: string;
  frequency: string;
  highlights: string[];
  outboundUrl: string;
  returnUrl: string;
  mapUrl: string;
}

export interface SiteValue {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "clock" | "heart" | "leaf" | "award" | "users";
}

export interface SocialChannel {
  id: string;
  name: string;
  handle: string;
  url: string;
  description: string;
}

export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://transportescordillera.cl",
  company: {
    legalName: "Empresa de Transportes Cordillera Limitada",
    shortName: "Transportes Cordillera",
    fantasyName: "Cordillera Bus Ltda.",
    rut: "76.065.520-1",
    systemName: "Trans O’Higgins",
    unitCode: "Unidad 6 · Recorridos 600",
    tagline: "Conectando Rancagua con seguridad, puntualidad y cercanía.",
    description:
      "Operadora oficial de los recorridos 600 del sistema de transporte público Trans O’Higgins en Rancagua y la Región del Libertador General Bernardo O’Higgins, Chile.",
    address: "Camino San Ramón 5804, Rancagua, Región de O’Higgins, Chile",
    city: "Rancagua",
    region: "Región del Libertador General Bernardo O’Higgins",
    country: "CL",
    foundedYear: 2004,
    logo: {
      imageUrl: "",
      alt: "Logotipo Transportes Cordillera Limitada",
    },
  },
  theme: {
    primary: "#B91C1C",
    primaryDark: "#7F1D1D",
    secondary: "#0F172A",
    accent: "#F59E0B",
    surface: "#F8FAFC",
  },
  images: {
    hero: "/images/hero-bus.jpg",
    community: "/images/community-bus.jpg",
    interior: "/images/interior-bus.jpg",
  },
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Historia", href: "#historia" },
    { label: "Misión y Valores", href: "#valores" },
    { label: "Recorridos 600", href: "#recorridos" },
    { label: "Compromiso", href: "#compromiso" },
    { label: "Contacto", href: "#contacto" },
  ],
  hero: {
    badge: "Sistema Trans O’Higgins · Unidad 6",
    title: "Movilidad urbana confiable para Rancagua y su comunidad",
    subtitle:
      "Operamos los recorridos 600 Oriente–Poniente conectando barrios, centros de salud, establecimientos educacionales y el corazón histórico de Rancagua cada día.",
    primaryCta: {
      label: "Ver Recorridos 600",
      href: "#recorridos",
    },
    secondaryCta: {
      label: "Contactar Atención",
      href: "#contacto",
    },
    stats: [
      { value: "5", label: "Servicios 600 activos" },
      { value: "10 min", label: "Frecuencia día hábil" },
      { value: "+20 años", label: "Al servicio de Rancagua" },
    ],
  },
  history: {
    eyebrow: "Nuestra Trayectoria",
    title: "Más de dos décadas impulsando el transporte mayor en O’Higgins",
    paragraphs: [
      "Constituida formalmente en Rancagua a inicios de 2004, Empresa de Transportes Cordillera Limitada nació del esfuerzo conjunto de transportistas locales comprometidos con modernizar la conectividad urbana de la capital regional.",
      "Como operadora de la Unidad 6 del sistema Trans O’Higgins, nuestros microbuses rojos recorren ejes fundamentales como Camino San Ramón, Edmundo Cabezas, Eduardo Frei Montalva, La Compañía, Baquedano, Av. Miguel Ramírez y Alameda.",
      "Seguimos trabajando día a día para ofrecer viajes seguros, tarifas reguladas y una atención cercana para estudiantes, personas mayores, trabajadores y familias de toda la ciudad.",
    ],
    milestones: [
      {
        year: "2004",
        title: "Fundación e inicio de operaciones",
        detail: "Constitución de Transportes Cordillera Ltda. e integración al proceso Trans O’Higgins en Rancagua.",
      },
      {
        year: "2015",
        title: "Cobertura al Hospital Regional",
        detail: "Incorporación de trazados hacia el nuevo Hospital Regional de Rancagua para ampliar el acceso en salud.",
      },
      {
        year: "Hoy",
        title: "Conectividad Oriente–Poniente",
        detail: "Operación continua de las líneas 601, 602, 603, 604 A y 604 B con frecuencias urbanas regulares.",
      },
    ],
  },
  missionVision: {
    eyebrow: "Propósito Corporativo",
    title: "Misión, Visión y Valores que guían cada kilómetro",
    mission:
      "Brindar un servicio de transporte público urbano seguro, puntual y accesible para los habitantes de Rancagua, conectando de manera eficiente los sectores oriente y poniente con trato digno y responsabilidad operacional.",
    vision:
      "Consolidarnos como un operador referente en movilidad regional dentro del sistema Trans O’Higgins, avanzando hacia estándares cada vez más modernos, sostenibles y centrados en la experiencia del pasajero.",
    values: [
      {
        id: "seguridad",
        title: "Seguridad Vial",
        description: "Conducción responsable, mantención preventiva de flota y respeto estricto a las normas de tránsito.",
        icon: "shield",
      },
      {
        id: "puntualidad",
        title: "Frecuencia y Puntualidad",
        description: "Planificación operativa orientada a mantener intervalos regulares de 10 minutos en días hábiles.",
        icon: "clock",
      },
      {
        id: "cercania",
        title: "Trato Cercano",
        description: "Respeto y cordialidad con cada pasajero, con especial cuidado hacia personas mayores y estudiantes.",
        icon: "heart",
      },
      {
        id: "comunidad",
        title: "Compromiso Local",
        description: "Raíces profundas en Rancagua y aporte permanente a la integración de barrios y servicios públicos.",
        icon: "users",
      },
    ] as SiteValue[],
  },
  routes: {
    eyebrow: "Red Urbana Trans O’Higgins",
    title: "Recorridos 600 (Oriente – Poniente)",
    subtitle:
      "Consulta los servicios operados por Transportes Cordillera Limitada, sus horarios de operación, frecuencias aproximadas y enlaces oficiales de trazado.",
    mapEmbedUrl: process.env.NEXT_PUBLIC_ROUTES_MAP_EMBED_URL || "",
    officialPortalUrl: "https://www.transohiggins.com/recorridos-600/",
    fares: {
      updatedLabel: "Valores de referencia (Febrero 2026)",
      general: "$580",
      senior: "$290",
      student: "$190",
    },
    frequencySummary: {
      weekday: "10 min aprox. (día hábil)",
      weekend: "12 a 15 min aprox. (sábado, domingo y festivos)",
    },
    services: [
      {
        code: "601",
        name: "Hospital – 25 de Febrero – Promaucaes",
        corridor: "Oriente – Poniente",
        description:
          "Conecta el sector Promaucaes y 25 de Febrero con ejes céntricos y el Hospital Regional de Rancagua.",
        weekdayHours: "07:00 a 21:30 hrs",
        weekendHours: "08:00 a 21:00 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["Hospital Regional", "25 de Febrero", "Promaucaes"],
        outboundUrl:
          process.env.NEXT_PUBLIC_ROUTE_601_OUTBOUND_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        returnUrl:
          process.env.NEXT_PUBLIC_ROUTE_601_RETURN_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        mapUrl:
          process.env.NEXT_PUBLIC_ROUTE_601_MAP_URL ||
          "https://www.transohiggins.com/recorridos-600/",
      },
      {
        code: "602",
        name: "El Tropezón – Hospital FUSAT",
        corridor: "Oriente – Poniente",
        description:
          "Servicio urbano que enlaza el sector El Tropezón y Camino San Ramón con centros asistenciales incluyendo Hospital FUSAT.",
        weekdayHours: "07:00 a 21:30 hrs",
        weekendHours: "08:00 a 21:00 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["El Tropezón", "La Cruz / Victoria", "Hospital FUSAT"],
        outboundUrl:
          process.env.NEXT_PUBLIC_ROUTE_602_OUTBOUND_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        returnUrl:
          process.env.NEXT_PUBLIC_ROUTE_602_RETURN_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        mapUrl:
          process.env.NEXT_PUBLIC_ROUTE_602_MAP_URL ||
          "https://www.transohiggins.com/recorridos-600/",
      },
      {
        code: "603",
        name: "San Ramón – Las Cumbres – Nuevo Horizonte",
        corridor: "Oriente – Poniente",
        description:
          "Recorrido troncal entre Camino San Ramón, áreas residenciales de Las Cumbres y el sector Nuevo Horizonte.",
        weekdayHours: "07:00 a 21:30 hrs",
        weekendHours: "08:00 a 21:00 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["Camino San Ramón", "Las Cumbres", "Nuevo Horizonte"],
        outboundUrl:
          process.env.NEXT_PUBLIC_ROUTE_603_OUTBOUND_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        returnUrl:
          process.env.NEXT_PUBLIC_ROUTE_603_RETURN_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        mapUrl:
          process.env.NEXT_PUBLIC_ROUTE_603_MAP_URL ||
          "https://www.transohiggins.com/recorridos-600/",
      },
      {
        code: "604 A",
        name: "Circunvalatorio A",
        corridor: "Circuito Urbano",
        description:
          "Trazado circunvalatorio en sentido A que articula avenidas estructurantes y barrios periféricos de Rancagua.",
        weekdayHours: "06:45 a 19:45 hrs",
        weekendHours: "08:05 a 19:45 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["Circunvalatorio A", "Alameda", "Av. Miguel Ramírez"],
        outboundUrl:
          process.env.NEXT_PUBLIC_ROUTE_604A_OUTBOUND_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        returnUrl:
          process.env.NEXT_PUBLIC_ROUTE_604A_RETURN_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        mapUrl:
          process.env.NEXT_PUBLIC_ROUTE_604A_MAP_URL ||
          "https://www.transohiggins.com/recorridos-600/",
      },
      {
        code: "604 B",
        name: "Circunvalatorio B",
        corridor: "Circuito Urbano",
        description:
          "Trazado circunvalatorio en sentido B complementario al 604 A para agilizar desplazamientos transversales.",
        weekdayHours: "06:45 a 19:45 hrs",
        weekendHours: "08:05 a 19:45 hrs",
        frequency: "10 min hábil / 12–15 min festivos",
        highlights: ["Circunvalatorio B", "Baquedano", "La Compañía"],
        outboundUrl:
          process.env.NEXT_PUBLIC_ROUTE_604B_OUTBOUND_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        returnUrl:
          process.env.NEXT_PUBLIC_ROUTE_604B_RETURN_URL ||
          "https://www.transohiggins.com/recorridos-600/",
        mapUrl:
          process.env.NEXT_PUBLIC_ROUTE_604B_MAP_URL ||
          "https://www.transohiggins.com/recorridos-600/",
      },
    ] as RouteService[],
  },
  commitment: {
    eyebrow: "Calidad de Servicio",
    title: "Nuestro compromiso diario con cada viaje",
    description:
      "Trabajamos bajo los lineamientos del Ministerio de Transportes y Telecomunicaciones (MTT) y la SEREMI de Transportes de O’Higgins para asegurar continuidad operacional y confort a bordo.",
    pillars: [
      {
        title: "Mantención Preventiva",
        description: "Inspecciones técnicas periódicas de frenos, carrocería, iluminación y accesibilidad.",
      },
      {
        title: "Higiene y Confort Interior",
        description: "Limpieza diaria de cabinas, pasamanos visibles y espacios pensados para un viaje cómodo.",
      },
      {
        title: "Tarifa Justa y Regulada",
        description: "Respeto irrestricto a las rebajas tarifarias para personas mayores y estudiantes con TNE.",
      },
      {
        title: "Vías Exclusivas y Eficiencia",
        description: "Coordinación con la red céntrica de vías exclusivas de Rancagua para reducir tiempos de traslado.",
      },
    ],
  },
  social: {
    eyebrow: "Redes Sociales y Canales Oficiales",
    title: "Conéctate con La 600 en Rancagua",
    subtitle:
      "Síguenos en nuestras redes sociales y revisa las actualizaciones oficiales de los recorridos 600.",
    channels: [
      {
        id: "instagram",
        name: "Instagram Oficial",
        handle: "@la600rancagua",
        url: "https://www.instagram.com/la600rancagua?cnvx=MW9xdjJ1MGgwcjU1aA%3D%3D&utm_source=qr",
        description: "Novedades diarias, avisos de servicio y comunidad de pasajeros de La 600.",
      },
      {
        id: "facebook",
        name: "Facebook Oficial",
        handle: "Transportes Cordillera · La 600",
        url: "https://www.facebook.com/share/1ELUBvR9BU/?mibextid=wwXIfr",
        description: "Comunicados, horarios especiales y contacto directo con nuestra comunidad en Rancagua.",
      },
      {
        id: "transohiggins",
        name: "Portal Trans O’Higgins",
        handle: "transohiggins.com/recorridos-600",
        url: "https://www.transohiggins.com/recorridos-600/",
        description: "Fichas de recorridos 600, horarios vigentes y avisos de contingencia regional.",
      },
    ] as SocialChannel[],
  },
  contact: {
    eyebrow: "Atención a Usuarios y Empresas",
    title: "Canales de contacto institucional",
    subtitle:
      "¿Tienes consultas sobre un recorrido, objetos extraviados o sugerencias de servicio? Comunícate con nuestra garita, oficina de administración o escríbenos.",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "transcordillera@gmail.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "72 2 234197",
    officePhone: process.env.NEXT_PUBLIC_OFFICE_PHONE || "9 319275716",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "569319275716",
    whatsappMessage:
      "Hola, me comunico desde el sitio web de Transportes Cordillera Limitada para realizar una consulta sobre los recorridos 600.",
    officeHours: "Lunes a Viernes de 09:00 a 18:00 hrs",
    terminalAddress: "Camino San Ramón 5804, Rancagua",
  },
};
