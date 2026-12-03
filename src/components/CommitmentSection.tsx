import Image from "next/image";
import { Route, Armchair, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const pillarIcons = {
  Route,
  Armchair,
  ShieldCheck,
  HeartHandshake,
};

export function CommitmentSection() {
  return (
    <section
      id="compromiso"
      className="bg-surface-light py-20 sm:py-28"
      aria-labelledby="commitment-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Content & Pillars */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue shadow-xs ring-1 ring-slate-200/80">
              <Sparkles className="h-4 w-4 text-brand-accent" aria-hidden="true" />
              <span>{siteConfig.commitment.eyebrow}</span>
            </div>

            <h2
              id="commitment-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              {siteConfig.commitment.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {siteConfig.commitment.subtitle}
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {siteConfig.commitment.pillars.map((pillar, index) => {
                const Icon = pillarIcons[pillar.icon];
                return (
                  <article
                    key={pillar.id}
                    className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-slate-200/80 transition-all hover:shadow-md hover:ring-brand-blue/30"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-white">
                        <Icon className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-extrabold text-slate-300">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-brand-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Photo Column */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200">
              <div className="relative aspect-[4/3] w-full lg:aspect-[4/5]">
                <Image
                  src={siteConfig.images.comfort.src}
                  alt={siteConfig.images.comfort.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/40 to-transparent p-6 text-white">
                <p className="text-sm font-bold">
                  Experiencia de viaje urbana pensada en las personas
                </p>
                <p className="mt-1 text-xs text-blue-100">
                  Comodidad, accesibilidad y operación responsable todos los días.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
