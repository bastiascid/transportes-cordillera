"use client";

import { useState } from "react";
import { ArrowLeftRight, Bus, Clock, ExternalLink, Map, Navigation, Ticket } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function RoutesSection() {
  const { routes } = siteConfig;
  const [selectedCode, setSelectedCode] = useState<string>("ALL");

  const filteredServices =
    selectedCode === "ALL"
      ? routes.services
      : routes.services.filter((s) => s.code === selectedCode);

  return (
    <section id="recorridos" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-red-700">
              {routes.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {routes.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {routes.subtitle}
            </p>
          </div>

          <a
            href={routes.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-red-700 hover:text-red-700"
          >
            Ficha oficial en Trans O’Higgins
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Tarifas y Frecuencias */}
        <div className="mt-10 grid gap-4 rounded-2xl bg-slate-900 p-6 text-white sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                Tarifa General
              </p>
              <p className="mt-1 text-2xl font-bold">{routes.fares.general}</p>
              <p className="mt-0.5 text-xs text-slate-400">{routes.fares.updatedLabel}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                Adulto Mayor
              </p>
              <p className="mt-1 text-2xl font-bold">{routes.fares.senior}</p>
              <p className="mt-0.5 text-xs text-slate-400">Tarifa rebajada vigente</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                Estudiantes (TNE)
              </p>
              <p className="mt-1 text-2xl font-bold">{routes.fares.student}</p>
              <p className="mt-0.5 text-xs text-slate-400">Con tarjeta vigente</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                Frecuencia Estimada
              </p>
              <p className="mt-1 text-sm font-semibold">{routes.frequencySummary.weekday}</p>
              <p className="mt-0.5 text-xs text-slate-400">{routes.frequencySummary.weekend}</p>
            </div>
          </div>
        </div>

        {/* Filtro de recorridos */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar recorridos">
          <button
            type="button"
            onClick={() => setSelectedCode("ALL")}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              selectedCode === "ALL"
                ? "bg-red-700 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Todos los servicios ({routes.services.length})
          </button>
          {routes.services.map((service) => (
            <button
              key={service.code}
              type="button"
              onClick={() => setSelectedCode(service.code)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                selectedCode === service.code
                  ? "bg-red-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Línea {service.code}
            </button>
          ))}
        </div>

        {/* Tarjetas de recorridos */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.code}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1 text-sm font-bold text-white">
                    <Bus className="h-4 w-4" aria-hidden="true" />
                    {service.code}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {service.corridor}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <dt className="font-medium text-slate-500">Lunes a Viernes</dt>
                    <dd className="font-semibold text-slate-900">{service.weekdayHours}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium text-slate-500">Sáb, Dom y Festivos</dt>
                    <dd className="font-semibold text-slate-900">{service.weekendHours}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                <a
                  href={service.outboundUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-100 px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-red-50 hover:text-red-700"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  Ida
                </a>
                <a
                  href={service.returnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-slate-100 px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-red-50 hover:text-red-700"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                  Regreso
                </a>
                <a
                  href={service.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg bg-red-700 px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-800"
                >
                  <Map className="h-3.5 w-3.5" aria-hidden="true" />
                  Mapa
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Mapa interactivo embebido opcional */}
        {routes.mapEmbedUrl ? (
          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
            <div className="border-b border-slate-200 bg-white px-6 py-4">
              <h3 className="text-base font-bold text-slate-900">
                Mapa interactivo de trazados — Recorridos 600
              </h3>
            </div>
            <iframe
              src={routes.mapEmbedUrl}
              title="Mapa de Recorridos 600 Transportes Cordillera"
              className="h-[440px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <p className="text-sm text-slate-600">
              Para visualizar el mapa detallado de trazados de ida y regreso, puedes consultar{" "}
              <a
                href={routes.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-red-700 underline underline-offset-4 hover:text-red-800"
              >
                el visor oficial de Recorridos 600 en Trans O’Higgins
              </a>{" "}
              o configurar <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">NEXT_PUBLIC_ROUTES_MAP_EMBED_URL</code> en tu entorno.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
