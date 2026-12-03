import Image from "next/image";
import { ArrowRight, Bus, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[82vh] items-center overflow-hidden bg-brand-navy-deep"
      aria-labelledby="hero-heading"
    >
      {/* Background Image */}
      <Image
        src={siteConfig.images.heroBus.src}
        alt={siteConfig.images.heroBus.alt}
        fill
        priority
        quality={85}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Corporate Gradient Overlay for high readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep/95 via-brand-navy/85 to-brand-navy/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/80 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100 backdrop-blur-sm sm:text-sm">
            <Bus className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <span>{siteConfig.hero.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]"
          >
            {siteConfig.hero.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-200 sm:text-xl">
            {siteConfig.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-accent px-6 py-4 text-base font-bold text-brand-navy shadow-lg shadow-amber-500/20 transition-all hover:bg-brand-accent-hover hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <span>{siteConfig.hero.primaryCta.label}</span>
            </a>

            <a
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              <span>{siteConfig.hero.secondaryCta.label}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
