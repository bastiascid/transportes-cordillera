import { ExternalLink, Globe, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function SocialSection() {
  const { social } = siteConfig;

  return (
    <section className="bg-slate-900 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
            {social.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {social.title}
          </h2>
          <p className="mt-3 text-base text-slate-300">{social.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {social.channels.map((channel) => {
            const Icon = channel.id === "transohiggins" ? Globe : Share2;
            return (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-amber-400/50 hover:bg-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-700 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300">
                      {channel.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-400">
                      {channel.handle}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      {channel.description}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
