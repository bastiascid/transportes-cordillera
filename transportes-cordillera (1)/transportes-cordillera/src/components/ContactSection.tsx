"use client";

import { useState, type FormEvent } from "react";
import { Building2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function ContactSection() {
  const { contact } = siteConfig;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Consulta sobre Recorridos 600");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(`[Web] ${subject} — ${name}`);
    const mailtoBody = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-red-700">
              {contact.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {contact.subtitle}
            </p>

            <dl className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-900">Dirección Terminal y Garita</dt>
                  <dd className="mt-0.5 text-sm text-slate-600">{contact.terminalAddress}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-900">Fono Red Fija Garita</dt>
                  <dd className="mt-0.5 text-sm text-slate-600">
                    <a
                      href={`tel:+56${contact.phone.replace(/\s+/g, "")}`}
                      className="font-medium hover:text-red-700"
                    >
                      {contact.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-900">Oficina de Administración</dt>
                  <dd className="mt-0.5 text-sm text-slate-600">
                    <a
                      href={`tel:+56${contact.officePhone.replace(/\s+/g, "")}`}
                      className="font-medium hover:text-red-700"
                    >
                      {contact.officePhone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-900">Correo Electrónico</dt>
                  <dd className="mt-0.5 text-sm text-slate-600">
                    <a href={`mailto:${contact.email}`} className="font-medium hover:text-red-700">
                      {contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-bold text-slate-900">Horario Administrativo</dt>
                  <dd className="mt-0.5 text-sm text-slate-600">{contact.officeHours}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900">Envíanos un mensaje</h3>
            <p className="mt-1 text-sm text-slate-600">
              Completa el formulario para abrir tu cliente de correo con los datos listos.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
                  Nombre completo
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. María González"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-700/20"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
                  Correo electrónico
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.cl"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-700/20"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700">
                  Motivo de consulta
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-700/20"
                >
                  <option>Consulta sobre Recorridos 600</option>
                  <option>Objetos extraviados</option>
                  <option>Sugerencia o felicitación</option>
                  <option>Reclamo de servicio</option>
                  <option>Contacto institucional / proveedores</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Indica línea (601–604 B), horario aproximado y detalle de tu consulta..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-700/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-800"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Preparar envío por correo
              </button>

              {submitted && (
                <p className="rounded-lg bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
                  Se abrió tu aplicación de correo para enviar la consulta a {contact.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
