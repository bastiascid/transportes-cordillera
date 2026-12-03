"use client";

import { siteConfig } from "@/config/site.config";

export function WhatsAppFloat() {
  const whatsappNetwork = siteConfig.social.networks.find(
    (n) => n.id === "whatsapp"
  );
  const directUrl =
    whatsappNetwork?.url ||
    (siteConfig.contact.whatsappNumber
      ? `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, "")}`
      : null);

  return (
    <a
      href={directUrl || "#contacto"}
      target={directUrl ? "_blank" : undefined}
      rel={directUrl ? "noopener noreferrer" : undefined}
      aria-label="Consultas por WhatsApp Business"
      title={
        directUrl
          ? "Escríbenos por WhatsApp Business"
          : "Ir a contacto (WhatsApp configurable en site.config.ts)"
      }
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 transition-transform hover:scale-105 hover:bg-[#1EBE5D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-6 w-6 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.461 3.492 1.336 5.008L2 22l5.156-1.352c1.469.797 3.125 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.82 14.078c-.242.688-1.422 1.32-1.969 1.398-.5.07-.961.328-3.25-.625-2.75-1.148-4.516-3.961-4.656-4.148-.141-.188-1.117-1.484-1.117-2.836 0-1.352.703-2.016.953-2.289.25-.273.547-.344.727-.344.18 0 .367.008.523.016.172.008.398-.062.625.477.234.562.789 1.922.859 2.062.07.141.117.305.023.492-.094.188-.141.305-.281.469-.141.164-.297.367-.422.492-.141.141-.289.297-.125.578.164.281.734 1.211 1.578 1.961 1.086.969 2 1.273 2.281 1.414.281.141.445.117.609-.07.164-.188.703-.82.891-1.102.188-.281.375-.234.633-.141.258.094 1.633.773 1.914.914.281.141.469.211.539.328.07.117.07.688-.172 1.375z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
