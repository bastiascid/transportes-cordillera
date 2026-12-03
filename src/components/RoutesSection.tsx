"use client";

import { useState } from "react";
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  Map,
  Bus,
  Info,
  ExternalLink,
  Navigation,
} from "lucide-react";
import { siteConfig, type RouteService } from "@/config/site.config";

export function RoutesSection() {
  const [notice, setNotice] = useState<string | null>(null);

  const handleRouteAction = (
    service: RouteService,
    actionLabel: string,
    url: string | null
  ) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      setNotice(null);
      return;
    }
    setNotice(
      `El enlace oficial para "${actionLabel}" de ${service.name} aún no ha sido configurado. Puede agregarse fácilmente en src/config/site.config.ts o mediante variables de entorno.`
    );
  };

  return (
    <section
      id="recorridos"
      className="bg-white py-20 sm:py-28"
      aria-labelledby="routes-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-sky px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue">
            <Bus className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.routes.eyebrow}</span>
          </div>
          <h2
            id="routes-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
          >
            {siteConfig.routes.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {siteConfig.routes.description}
          </p>
        </div>

        {/* Coverage Sectors */}
        <div className="mt-10 rounded-2xl bg-surface-light p-6 ring-1 ring-slate-200/80 sm:p-8">
          <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-brand-navy">
            <Navigation className="h-4 w-4 text-brand-blue" aria-hidden="true" />
            <span>Principales sectores y ejes de cobertura</span>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Sectores y calles de cobertura">
            {siteConfig.routes.coverageSectors.map((sector) => (
              <li
                key={sector}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-navy shadow-xs ring-1 ring-slate-200"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                <span>{sector}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Configurable Notice Banner */}
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex items-start justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
              <p>{notice}</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold text-amber-800 hover:bg-amber-100"
            >
              Cerrar
            </button>
          </div>
        )}

        {/* Service Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteConfig.routes.services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-brand-blue/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy px-3.5 py-1.5 text-sm font-extrabold text-white">
                    <Bus className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                    {service.code}
                  </span>
                  <span className="rounded-full bg-brand-sky px-3 py-1 text-xs font-semibold text-brand-blue">
                    {service.isConfigured ? "Enlace activo" : "Configurable"}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  {service.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand-blue">
                  {service.directionSummary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    handleRouteAction(
                      service,
                      "Ver recorrido de ida",
                      service.outboundMapUrl
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <span>Ver recorrido de ida</span>
                  <ArrowRight className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleRouteAction(
                      service,
                      "Ver recorrido de regreso",
                      service.returnMapUrl
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl bg-brand-sky px-4 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <span>Ver recorrido de regreso</span>
                  <ArrowLeft className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleRouteAction(
                      service,
                      "Mapa del recorrido",
                      service.interactiveMapUrl
                    )
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-blue hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <Map className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <span>Ver mapa del recorrido</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Map Container */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-surface-light ring-1 ring-slate-200 shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky text-brand-blue">
                <Map className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-brand-navy">
                  Mapa interactivo de cobertura — Rancagua
                </h3>
                <p className="text-xs text-slate-500">
                  Espacio preparado para integrar Google My Maps o visor oficial de trazados 600.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-surface-light px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200 sm:self-auto">
              <MapPin className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
              Oriente – Poniente
            </span>
          </div>

          <div className="relative h-[380px] w-full sm:h-[440px]">
            <iframe
              title="Mapa interactivo de Rancagua y cobertura de recorridos 600"
              src={siteConfig.routes.mapEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
