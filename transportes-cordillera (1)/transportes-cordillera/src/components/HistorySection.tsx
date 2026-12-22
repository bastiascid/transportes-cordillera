import { Calendar } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function HistorySection() {
  const { history, images } = siteConfig;

  return (
    <section id="historia" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-red-700">
              {history.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {history.title}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              {history.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 space-y-4 border-l-2 border-red-200 pl-5">
              {history.milestones.map((item) => (
                <div key={item.year} className="relative">
                  <div className="flex items-center gap-2 text-sm font-bold text-red-700">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>{item.year}</span>
                    <span className="text-slate-900">— {item.title}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200">
              <img
                src={images.community}
                alt="Pasajeros abordando bus urbano de Transportes Cordillera en Rancagua"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
              <p className="text-xs font-medium text-slate-600">
                <strong className="text-slate-900">{siteConfig.company.legalName}</strong>{" "}
                · RUT {siteConfig.company.rut} · Base operativa en{" "}
                {siteConfig.company.address}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
