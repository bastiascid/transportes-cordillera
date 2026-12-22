import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function WhatsAppFloat() {
  const { whatsappNumber, whatsappMessage } = siteConfig.contact;
  if (!whatsappNumber) return null;

  const cleanNumber = whatsappNumber.replace(/\D/g, "");
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp a Transportes Cordillera"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition-transform hover:scale-105 hover:bg-emerald-700"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
