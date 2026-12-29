"use client";

import { useState } from "react";
import { ExternalLink, Share2, Info } from "lucide-react";
import { siteConfig, type SocialNetwork } from "@/config/site.config";

function SocialIcon({ id }: { id: SocialNetwork["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.461 3.492 1.336 5.008L2 22l5.156-1.352c1.469.797 3.125 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.82 14.078c-.242.688-1.422 1.32-1.969 1.398-.5.07-.961.328-3.25-.625-2.75-1.148-4.516-3.961-4.656-4.148-.141-.188-1.117-1.484-1.117-2.836 0-1.352.703-2.016.953-2.289.25-.273.547-.344.727-.344.18 0 .367.008.523.016.172.008.398-.062.625.477.234.562.789 1.922.859 2.062.07.141.117.305.023.492-.094.188-.141.305-.281.469-.141.164-.297.367-.422.492-.141.141-.289.297-.125.578.164.281.734 1.211 1.578 1.961 1.086.969 2 1.273 2.281 1.414.281.141.445.117.609-.07.164-.188.703-.82.891-1.102.188-.281.375-.234.633-.141.258.094 1.633.773 1.914.914.281.141.469.211.539.328.07.117.07.688-.172 1.375z" />
        </svg>
      );
  }
}

const brandStyles: Record<SocialNetwork["id"], string> = {
  facebook: "bg-[#1877F2]/10 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white",
  instagram: "bg-[#E4405F]/10 text-[#E4405F] group-hover:bg-[#E4405F] group-hover:text-white",
  whatsapp: "bg-[#25D366]/10 text-[#16A34A] group-hover:bg-[#25D366] group-hover:text-white",
};

export function SocialSection() {
  const [notice, setNotice] = useState<string | null>(null);

  const handleSocialClick = (network: SocialNetwork) => {
    if (network.url) {
      window.open(network.url, "_blank", "noopener,noreferrer");
      setNotice(null);
      return;
    }
    setNotice(
      `El enlace oficial de ${network.name} aún no ha sido configurado. Puede activarse definiendo la variable de entorno correspondiente o editando src/config/site.config.ts.`
    );
  };

  return (
    <section
      id="redes"
      className="bg-white py-20 sm:py-28"
      aria-labelledby="social-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-sky px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue">
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.social.eyebrow}</span>
          </div>
          <h2
            id="social-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
          >
            {siteConfig.social.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {siteConfig.social.description}
          </p>
        </div>

        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="mx-auto mt-8 flex max-w-3xl items-start justify-between gap-4 rounded-2xl border border-blue-200 bg-brand-sky p-4 text-sm text-brand-navy"
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden="true" />
              <p>{notice}</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold text-brand-blue hover:bg-blue-100"
            >
              Cerrar
            </button>
          </div>
        )}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.social.networks.map((network) => (
            <article
              key={network.id}
              className="group flex flex-col justify-between rounded-2xl bg-surface-light p-6 ring-1 ring-slate-200/80 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-md hover:ring-brand-blue/30"
            >
              <div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${brandStyles[network.id]}`}
                >
                  <SocialIcon id={network.id} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-brand-navy">
                  {network.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-brand-blue">
                  {network.url ? "Perfil oficial activo" : network.handleLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {network.description}
                </p>
              </div>

              {network.url ? (
                <a
                  href={network.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setNotice(null)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-brand-navy shadow-xs ring-1 ring-slate-200 transition-colors hover:bg-brand-navy hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <span>{network.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSocialClick(network)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-brand-navy shadow-xs ring-1 ring-slate-200 transition-colors hover:bg-brand-navy hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <span>{network.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </article>
          ))}
        </div>

        {/* Optional Social Feed Embed Container */}
        {siteConfig.social.socialFeedEmbedUrl ? (
          <div className="mx-auto mt-12 max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Publicaciones recientes de redes sociales"
              src={siteConfig.social.socialFeedEmbedUrl}
              className="h-[520px] w-full border-0"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-surface-light/70 p-6 text-center sm:p-8">
            <p className="text-sm font-semibold text-brand-navy">
              Espacio preparado para integrar publicaciones de Instagram o Facebook
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Configura la variable <code className="rounded bg-white px-1.5 py-0.5 font-mono text-brand-blue">NEXT_PUBLIC_SOCIAL_FEED_EMBED_URL</code> para mostrar el feed oficial en tiempo real.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
