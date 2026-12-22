import { BusFront } from "lucide-react";
import { siteConfig } from "@/config/site.config";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const { imageUrl, alt } = siteConfig.company.logo;
  const textColor = variant === "light" ? "text-white" : "text-slate-900";
  const subColor = variant === "light" ? "text-slate-300" : "text-slate-500";

  if (imageUrl) {
    return (
      <div className="flex items-center gap-3">
        <img
          src={imageUrl}
          alt={alt}
          className="h-10 w-auto object-contain"
        />
        <div className="leading-tight">
          <span className={`block text-base font-bold tracking-tight ${textColor}`}>
            {siteConfig.company.shortName}
          </span>
          <span className={`block text-[11px] font-medium uppercase tracking-wider ${subColor}`}>
            {siteConfig.company.unitCode}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-700 text-white shadow-sm">
        <BusFront className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="leading-tight">
        <span className={`block text-base font-bold tracking-tight ${textColor}`}>
          {siteConfig.company.shortName}
        </span>
        <span className={`block text-[11px] font-medium uppercase tracking-wider ${subColor}`}>
          {siteConfig.company.unitCode}
        </span>
      </div>
    </div>
  );
}
