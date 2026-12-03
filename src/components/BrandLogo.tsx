import Image from "next/image";
import { siteConfig } from "@/config/site.config";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const isLight = variant === "light";

  if (siteConfig.company.logo.imageUrl) {
    return (
      <div
        className={`flex items-center gap-3 ${
          isLight ? "rounded-xl bg-white px-3 py-2 shadow-sm" : ""
        } ${className}`}
      >
        <Image
          src={siteConfig.company.logo.imageUrl}
          alt={siteConfig.company.logo.alt}
          width={220}
          height={64}
          className="h-11 w-auto object-contain sm:h-12"
          priority
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          isLight
            ? "bg-white/10 ring-1 ring-white/20"
            : "bg-brand-navy ring-1 ring-brand-navy/10"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
        >
          {/* Cordillera mountain silhouette */}
          <path
            d="M4 27L13.5 12.5L20 21.5L26 14.5L36 27H4Z"
            fill={isLight ? "#FFFFFF" : "#FFFFFF"}
            fillOpacity="0.95"
          />
          {/* Accent transit route curve */}
          <path
            d="M6 31.5C13 28 24 28 34 31.5"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Peak highlight */}
          <path
            d="M13.5 12.5L16.5 17H10.5L13.5 12.5Z"
            fill="#60A5FA"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`text-base font-extrabold tracking-tight sm:text-lg ${
            isLight ? "text-white" : "text-brand-navy"
          }`}
        >
          {siteConfig.company.shortName}
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-wider ${
            isLight ? "text-blue-200" : "text-brand-blue"
          }`}
        >
          Recorridos 600 · {siteConfig.company.systemName}
        </span>
      </div>
    </div>
  );
}
