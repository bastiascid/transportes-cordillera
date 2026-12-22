import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site.config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteConfig.company.shortName} | Recorridos 600 Trans O’Higgins`,
    template: `%s | ${siteConfig.company.shortName}`,
  },
  description: siteConfig.company.description,
  keywords: [
    "Transportes Cordillera Limitada",
    "Cordillera Bus",
    "La 600 Rancagua",
    "Trans O'Higgins",
    "Recorridos 600",
    "Microbuses Rancagua",
    "Transporte público Rancagua",
    "601",
    "602",
    "603",
    "604 A",
    "604 B",
  ],
  authors: [{ name: siteConfig.company.legalName }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: baseUrl,
    siteName: siteConfig.company.legalName,
    title: `${siteConfig.company.shortName} — Recorridos 600 Trans O’Higgins`,
    description: siteConfig.company.description,
    images: [
      {
        url: siteConfig.images.hero,
        width: 1376,
        height: 768,
        alt: `${siteConfig.company.shortName} — Transporte urbano en Rancagua`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.company.shortName} — Recorridos 600`,
    description: siteConfig.company.description,
    images: [siteConfig.images.hero],
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.company.legalName,
    alternateName: siteConfig.company.fantasyName,
    url: baseUrl,
    description: siteConfig.company.description,
    sameAs: [
      "https://www.instagram.com/la600rancagua?cnvx=MW9xdjJ1MGgwcjU1aA%3D%3D&utm_source=qr",
      "https://www.facebook.com/share/1ELUBvR9BU/?mibextid=wwXIfr",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Camino San Ramón 5804",
      addressLocality: siteConfig.company.city,
      addressRegion: siteConfig.company.region,
      addressCountry: siteConfig.company.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+56 ${siteConfig.contact.phone}`,
        email: siteConfig.contact.email,
        contactType: "customer service",
        name: "Fono Red Fija Garita",
        areaServed: "CL",
        availableLanguage: "Spanish",
      },
      {
        "@type": "ContactPoint",
        telephone: `+56 ${siteConfig.contact.officePhone}`,
        email: siteConfig.contact.email,
        contactType: "administration",
        name: "Oficina de Administración",
        areaServed: "CL",
        availableLanguage: "Spanish",
      },
    ],
  };

  return (
    <html lang="es-CL" className={jakarta.variable}>
      <body className="font-sans antialiased bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
