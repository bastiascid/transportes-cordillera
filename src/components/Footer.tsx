"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Shield, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { BrandLogo } from "./BrandLogo";

function formatTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.length === 9) return `tel:+56${digits}`;
  return `tel:${digits}`;
}

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!privacyOpen) return;
    const previousOverflow = document.body.style.overflow;
    const triggerEl = triggerButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPrivacyOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [privacyOpen]);

  return (
    <footer className="bg-brand-navy-deep text-slate-300" aria-label="Pie de página">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Institutional Description */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {siteConfig.company.name} es empresa operadora de los recorridos 600 del sistema de transporte público {siteConfig.company.systemName}, comprometida con conectar a las personas de la {siteConfig.company.region}.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.social.networks.map((network) => (
                <a
                  key={network.id}
                  href={network.url || "#redes"}
                  target={network.url ? "_blank" : undefined}
                  rel={network.url ? "noopener noreferrer" : undefined}
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-accent hover:text-brand-navy"
                >
                  {network.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Accesos rápidos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-brand-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Recorridos 600 */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Recorridos 600
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Servicios urbanos Oriente-Poniente en {siteConfig.company.city}, con cobertura por sectores clave:
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-slate-300">
              {siteConfig.routes.coverageSectors.map((sector) => (
                <li key={sector} className="truncate">
                  • {sector}
                </li>
              ))}
            </ul>
            <a
              href="#recorridos"
              className="mt-4 inline-block text-xs font-bold text-brand-accent hover:underline"
            >
              Ver información de recorridos →
            </a>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contacto
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <span className="text-xs text-slate-300">
                  {siteConfig.contact.officeAddress.value ||
                    siteConfig.contact.officeAddress.placeholder}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                {siteConfig.contact.phone.value ? (
                  <a
                    href={formatTelHref(siteConfig.contact.phone.value)}
                    className="text-xs text-slate-300 transition-colors hover:text-brand-accent"
                  >
                    {siteConfig.contact.phone.value}
                  </a>
                ) : (
                  <span className="text-xs text-slate-300">
                    {siteConfig.contact.phone.placeholder}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                {siteConfig.contact.email.value ? (
                  <a
                    href={`mailto:${siteConfig.contact.email.value}`}
                    className="text-xs text-slate-300 transition-colors hover:text-brand-accent"
                  >
                    {siteConfig.contact.email.value}
                  </a>
                ) : (
                  <span className="text-xs text-slate-300">
                    {siteConfig.contact.email.placeholder}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <span className="text-xs text-slate-300">
                  {siteConfig.contact.hours.value ||
                    siteConfig.contact.hours.placeholder}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>{siteConfig.company.copyright}</p>
          <button
            ref={triggerButtonRef}
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-white"
          >
            <Shield className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
            <span>Aviso de privacidad</span>
          </button>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setPrivacyOpen(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-slate-700 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3
                id="privacy-modal-title"
                className="text-lg font-bold text-brand-navy"
              >
                Aviso de Privacidad
              </h3>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Cerrar aviso de privacidad"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-brand-navy"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <p>
                {siteConfig.company.name} resguarda la confidencialidad de los datos personales entregados voluntariamente a través de los canales de contacto dispuestos en este sitio web institucional.
              </p>
              <p>
                La información proporcionada será utilizada exclusivamente para responder consultas, solicitudes o comentarios relacionados con los servicios de transporte público operados por la empresa, conforme a la normativa vigente en Chile sobre protección de la vida privada.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-xl bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
