import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function CommitmentSection() {
  const { commitment, images } = siteConfig;

  return (
    <section id="compromiso" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200">
              <img
                src={images.interior}
                alt="Interior limpio y seguro de un microbús de Transportes Cordillera"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-red-700">
              {commitment.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {commitment.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {commitment.description}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {commitment.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                >
                  <div className="flex items-center gap-2 text-red-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
