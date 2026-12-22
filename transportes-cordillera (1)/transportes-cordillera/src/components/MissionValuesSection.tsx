import { Award, Clock, Compass, Heart, Leaf, ShieldCheck, Target, Users } from "lucide-react";
import { siteConfig, type SiteValue } from "@/config/site.config";

const iconMap: Record<SiteValue["icon"], React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  clock: Clock,
  heart: Heart,
  leaf: Leaf,
  award: Award,
  users: Users,
};

export function MissionValuesSection() {
  const { missionVision } = siteConfig;

  return (
    <section id="valores" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-red-700">
            {missionVision.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {missionVision.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700">
              <Target className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-slate-900">Nuestra Misión</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {missionVision.mission}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-slate-900">Nuestra Visión</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {missionVision.vision}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {missionVision.values.map((val) => {
            const Icon = iconMap[val.icon] || ShieldCheck;
            return (
              <div
                key={val.id}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
