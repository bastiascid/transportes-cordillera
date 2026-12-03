import {
  Users,
  CheckCircle2,
  ShieldCheck,
  Armchair,
  HeartHandshake,
  Award,
  Target,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";

const iconMap = {
  Users,
  CheckCircle2,
  ShieldCheck,
  Armchair,
  HeartHandshake,
  Award,
};

export function MissionValuesSection() {
  return (
    <section
      id="mision"
      className="bg-surface-light py-20 sm:py-28"
      aria-labelledby="mission-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue shadow-xs ring-1 ring-slate-200/80">
            <Target className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <span>{siteConfig.missionAndValues.eyebrow}</span>
          </div>
          <h2
            id="mission-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
          >
            {siteConfig.missionAndValues.title}
          </h2>
        </div>

        {/* Mission Highlight Card */}
        <div className="mt-12 overflow-hidden rounded-3xl bg-brand-navy p-8 text-white shadow-xl sm:p-12">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-block rounded-full bg-brand-accent/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-accent">
              {siteConfig.missionAndValues.missionTitle}
            </span>
            <p className="mt-5 text-xl font-medium leading-relaxed text-white sm:text-2xl lg:leading-relaxed">
              “{siteConfig.missionAndValues.missionText}”
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.missionAndValues.values.map((value) => {
            const Icon = iconMap[value.icon];
            return (
              <article
                key={value.id}
                className="group rounded-2xl bg-white p-7 shadow-xs ring-1 ring-slate-200/80 transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:ring-brand-blue/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-sky text-brand-blue transition-colors group-hover:bg-brand-navy group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-brand-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
