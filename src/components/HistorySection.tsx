import Image from "next/image";
import { Building2, Compass } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function HistorySection() {
  return (
    <section
      id="nosotros"
      className="bg-white py-20 sm:py-28"
      aria-labelledby="history-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200/80">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={siteConfig.images.community.src}
                  alt={siteConfig.images.community.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/40 to-transparent p-6">
                <div className="flex items-center gap-3 text-white">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-brand-navy">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">
                      {siteConfig.company.region}
                    </p>
                    <p className="text-xs text-blue-100">
                      Operación de transporte público urbano · {siteConfig.company.systemName}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-sky px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.history.eyebrow}</span>
            </div>

            <h2
              id="history-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              {siteConfig.history.title}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {siteConfig.history.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
