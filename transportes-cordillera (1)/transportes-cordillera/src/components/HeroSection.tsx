import { ArrowRight, MapPin, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function HeroSection() {
  const { hero, images, company } = siteConfig;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt={`${company.shortName} en Rancagua, Región de O’Higgins`}
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-700/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-red-200">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-slate-200 sm:text-xl">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-900/30 transition-all hover:bg-red-600"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/15 pt-8 sm:max-w-lg">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-medium text-slate-300">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
