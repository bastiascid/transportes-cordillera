"use client";

import { useState, useEffect } from "react";
import { Menu, X, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { BrandLogo } from "./BrandLogo";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label={`Ir al inicio - ${siteConfig.company.name}`}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden xl:flex items-center gap-1"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-sky hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#recorridos"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-accent px-4 py-2.5 text-sm font-bold text-brand-navy shadow-sm transition-all hover:bg-brand-accent-hover hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Consulta nuestros recorridos</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex xl:hidden items-center justify-center rounded-xl p-2.5 text-brand-navy hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-brand-sky hover:text-brand-navy"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#recorridos"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-accent px-4 py-3 text-base font-bold text-brand-navy shadow-sm transition-colors hover:bg-brand-accent-hover hover:text-white"
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span>Consulta nuestros recorridos</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
