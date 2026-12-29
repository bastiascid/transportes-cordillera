"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface RouteMapProps {
  routeCode: string;
  routeName: string;
  direction: "outbound" | "return";
  path: [number, number][];
}

function createPopupElement(
  label: string,
  routeCode: string,
  routeName: string
): HTMLDivElement {
  const wrapper = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = label;
  const br = document.createElement("br");
  const subtitle = document.createTextNode(
    `Recorrido ${routeCode} — ${routeName}`
  );
  wrapper.appendChild(title);
  wrapper.appendChild(br);
  wrapper.appendChild(subtitle);
  return wrapper;
}

export function RouteMap({
  routeCode,
  routeName,
  direction,
  path,
}: RouteMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [-34.1708, -70.7444],
      zoom: 13,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    layerGroupRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup || path.length === 0) return;

    layerGroup.clearLayers();

    const lineColor = direction === "outbound" ? "#0B2545" : "#D97706";
    const dirLabel = direction === "outbound" ? "Ida" : "Regreso";

    const polyline = L.polyline(path, {
      color: lineColor,
      weight: 5,
      opacity: 0.9,
      lineJoin: "round",
    }).addTo(layerGroup);

    const startPoint = path[0];
    const endPoint = path[path.length - 1];

    L.circleMarker(startPoint, {
      radius: 8,
      fillColor: "#16A34A",
      color: "#FFFFFF",
      weight: 3,
      fillOpacity: 1,
    })
      .bindPopup(createPopupElement(`Inicio (${dirLabel})`, routeCode, routeName))
      .addTo(layerGroup);

    L.circleMarker(endPoint, {
      radius: 8,
      fillColor: "#DC2626",
      color: "#FFFFFF",
      weight: 3,
      fillOpacity: 1,
    })
      .bindPopup(
        createPopupElement(`Término (${dirLabel})`, routeCode, routeName)
      )
      .addTo(layerGroup);

    map.fitBounds(polyline.getBounds(), { padding: [36, 36] });
  }, [routeCode, routeName, direction, path]);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="h-[380px] w-full sm:h-[440px] z-0"
        aria-label={`Mapa interactivo del recorrido ${routeCode} en sentido ${
          direction === "outbound" ? "ida" : "regreso"
        }`}
      />
      <div
        className="pointer-events-none absolute bottom-3 left-3 z-[400] flex flex-wrap items-center gap-3 rounded-xl bg-white/95 px-3 py-2 text-[11px] font-semibold text-brand-navy shadow-md ring-1 ring-slate-200 backdrop-blur-xs"
        aria-hidden="true"
      >
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 ring-2 ring-white" />
          Inicio
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-white" />
          Término
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`h-1.5 w-4 rounded-full ${
              direction === "outbound" ? "bg-brand-navy" : "bg-amber-600"
            }`}
          />
          {direction === "outbound" ? "Sentido Ida" : "Sentido Regreso"}
        </span>
      </div>
    </div>
  );
}
