import { siteConfig } from "@/config/site.config";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {siteConfig.company.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Datos Institucionales y Contacto
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>{siteConfig.company.legalName}</li>
              <li>RUT: {siteConfig.company.rut}</li>
              <li>{siteConfig.contact.terminalAddress}</li>
              <li>Garita: {siteConfig.contact.phone}</li>
              <li>Administración: {siteConfig.contact.officePhone}</li>
              <li>{siteConfig.contact.email}</li>
              <li className="pt-1 flex gap-4">
                {siteConfig.social.channels
                  .filter((c) => c.id === "instagram" || c.id === "facebook")
                  .map((c) => (
                    <a
                      key={c.id}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-slate-300 underline underline-offset-4 hover:text-white"
                    >
                      {c.id === "instagram" ? "Instagram" : "Facebook"}
                    </a>
                  ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {siteConfig.company.legalName}. Todos los derechos reservados.
          </p>
          <p>
            Operador {siteConfig.company.unitCode} · {siteConfig.company.systemName}
          </p>
        </div>
      </div>
    </footer>
  );
}
