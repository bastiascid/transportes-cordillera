"use client";

import { useState, useRef } from "react";
import dynamic from "next/dynamic";
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  Map,
  Bus,
  Clock,
  Navigation,
  Ticket,
  ExternalLink,
} from "lucide-react";
import { siteConfig, type RouteService } from "@/config/site.config";

const RouteMap = dynamic(
  () => import("./RouteMap").then((mod) => mod.RouteMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center bg-slate-100 text-sm font-medium text-slate-500 sm:h-[440px]">
        Cargando mapa interactivo de Rancagua...
      </div>
    ),
  }
);

export function RoutesSection() {
  const [selectedService, setSelectedService] = useState<RouteService>(
    siteConfig.routes.services[0]
  );
  const [direction, setDirection] = useState<"outbound" | "return">("outbound");
  const mapSectionRef = useRef<HTMLDivElement | null>(null);

  const handleSelectRoute = (
    service: RouteService,
    dir: "outbound" | "return",
    scrollToMap = true
  ) => {
    setSelectedService(service);
    setDirection(dir);
    if (scrollToMap && mapSectionRef.current) {
      mapSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const activeStreets =
    direction === "outbound"
      ? selectedService.outboundStreets
      : selectedService.returnStreets;

  const activePath =
    direction === "outbound"
      ? selectedService.outboundPath
      : selectedService.returnPath;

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

        {/* Fares & Coverage Bar */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl bg-surface-light p-6 ring-1 ring-slate-200/80 lg:col-span-8">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-brand-navy">
              <Navigation className="h-4 w-4 text-brand-blue" aria-hidden="true" />
              <span>Principales sectores y ejes de cobertura</span>
            </div>
            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label="Sectores y calles de cobertura"
            >
              {siteConfig.routes.coverageSectors.map((sector) => (
                <li
                  key={sector}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-navy shadow-xs ring-1 ring-slate-200"
                >
                  <MapPin
                    className="h-3.5 w-3.5 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-brand-navy p-6 text-white shadow-sm lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent">
              <Ticket className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.routes.fares.updatedLabel}</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-lg font-extrabold text-white">
                  {siteConfig.routes.fares.general}
                </p>
                <p className="text-[11px] text-blue-100">General</p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-lg font-extrabold text-white">
                  {siteConfig.routes.fares.senior}
                </p>
                <p className="text-[11px] text-blue-100">Adulto Mayor</p>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <p className="text-lg font-extrabold text-white">
                  {siteConfig.routes.fares.student}
                </p>
                <p className="text-[11px] text-blue-100">Estudiante</p>
              </div>
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteConfig.routes.services.map((service) => {
            const isSelected = selectedService.id === service.id;
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm transition-all ${
                  isSelected
                    ? "ring-2 ring-brand-blue shadow-md"
                    : "ring-1 ring-slate-200 hover:shadow-md hover:ring-brand-blue/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy px-3.5 py-1.5 text-sm font-extrabold text-white">
                      <Bus
                        className="h-4 w-4 text-brand-accent"
                        aria-hidden="true"
                      />
                      Línea {service.code}
                    </span>
                    <span className="rounded-full bg-brand-sky px-3 py-1 text-xs font-semibold text-brand-blue">
                      {isSelected ? "En mapa" : "Activo"}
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

                  <div className="mt-4 space-y-1.5 rounded-xl bg-surface-light p-3 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock
                        className="h-3.5 w-3.5 shrink-0 text-brand-blue"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>L–V:</strong> {service.weekdayHours}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock
                        className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Sáb/Dom/Fest:</strong> {service.weekendHours}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => handleSelectRoute(service, "outbound", true)}
                    className="flex w-full items-center justify-between rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  >
                    <span>Ver recorrido de ida</span>
                    <ArrowRight
                      className="h-4 w-4 text-brand-accent"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectRoute(service, "return", true)}
                    className="flex w-full items-center justify-between rounded-xl bg-brand-sky px-4 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  >
                    <span>Ver recorrido de regreso</span>
                    <ArrowLeft
                      className="h-4 w-4 text-brand-blue"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Leaflet + OpenStreetMap Container */}
        <div
          ref={mapSectionRef}
          className="mt-14 overflow-hidden rounded-3xl bg-surface-light shadow-sm ring-1 ring-slate-200"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-sky text-brand-blue">
                <Map className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-brand-navy">
                  Mapa interactivo — Línea {selectedService.code}:{" "}
                  {selectedService.name}
                </h3>
                <p className="text-xs text-slate-500">
                  Sentido{" "}
                  <strong className="text-brand-navy">
                    {direction === "outbound"
                      ? selectedService.outboundLabel
                      : selectedService.returnLabel}
                  </strong>{" "}
                  · OpenStreetMap + Leaflet
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {siteConfig.routes.services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectRoute(s, direction, false)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    selectedService.id === s.id
                      ? "bg-brand-navy text-white"
                      : "bg-surface-light text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {s.code}
                </button>
              ))}
              <div className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" />
              <button
                type="button"
                onClick={() => setDirection("outbound")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  direction === "outbound"
                    ? "bg-brand-blue text-white"
                    : "bg-surface-light text-slate-700 hover:bg-slate-200"
                }`}
              >
                Ida
              </button>
              <button
                type="button"
                onClick={() => setDirection("return")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  direction === "return"
                    ? "bg-brand-accent text-brand-navy"
                    : "bg-surface-light text-slate-700 hover:bg-slate-200"
                }`}
              >
                Regreso
              </button>
              {siteConfig.routes.mapEmbedUrl && (
                <a
                  href={siteConfig.routes.mapEmbedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-navy hover:border-brand-blue"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <RouteMap
            routeCode={selectedService.code}
            routeName={selectedService.name}
            direction={direction}
            path={activePath}
          />

          {/* Street-by-street itinerary */}
          <div className="border-t border-slate-200 bg-white px-6 py-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Ejes principales — Línea {selectedService.code} (
              {direction === "outbound" ? "Ida" : "Regreso"})
            </p>
            <ol className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-medium text-brand-navy">
              {activeStreets.map((street, idx) => (
                <li key={`${street}-${idx}`} className="inline-flex items-center gap-2">
                  <span className="rounded-lg bg-brand-sky px-2.5 py-1 font-semibold">
                    {street}
                  </span>
                  {idx < activeStreets.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
