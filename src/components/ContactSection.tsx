"use client";

import { useState, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { siteConfig, type ContactField } from "@/config/site.config";

function ContactInfoCard({
  icon: Icon,
  field,
}: {
  icon: typeof MapPin;
  field: ContactField;
}) {
  const displayValue = field.value || field.placeholder;
  const isConfigured = Boolean(field.value);
  const cleanHrefValue =
    field.value && field.hrefPrefix === "tel:"
      ? (() => {
          const digits = field.value.replace(/[^\d+]/g, "");
          if (digits.startsWith("+")) return digits;
          if (digits.length === 9) return `+56${digits}`;
          return digits;
        })()
      : field.value;

  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-xs ring-1 ring-slate-200/80">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky text-brand-blue">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {field.label}
        </p>
        {isConfigured && field.hrefPrefix && cleanHrefValue ? (
          <a
            href={`${field.hrefPrefix}${cleanHrefValue}`}
            className="mt-1 block break-words text-sm font-semibold text-brand-navy hover:text-brand-blue"
          >
            {displayValue}
          </a>
        ) : (
          <p
            className={`mt-1 break-words text-sm ${
              isConfigured ? "font-semibold text-brand-navy" : "italic text-slate-500"
            }`}
          >
            {displayValue}
          </p>
        )}
      </div>
    </div>
  );
}

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(siteConfig.contact.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          nombre: formData.nombre.trim(),
          correo: formData.correo.trim(),
          telefono: formData.telefono.trim() || "No indicado",
          asunto: formData.asunto.trim(),
          mensaje: formData.mensaje.trim(),
          _subject: `[Sitio Web] ${formData.asunto.trim()}`,
          _replyto: formData.correo.trim(),
          _template: "table",
          _honey: honeypot,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (
        !response.ok ||
        result?.success === false ||
        result?.success === "false"
      ) {
        throw new Error(
          result?.message ||
            "No fue posible entregar tu mensaje en este momento."
        );
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        `No pudimos enviar el formulario automáticamente en este momento. Por favor intenta nuevamente o escríbenos directamente a ${siteConfig.contact.email.value || "nuestro correo institucional"}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      nombre: "",
      correo: "",
      telefono: "",
      asunto: "",
      mensaje: "",
    });
    setHoneypot("");
    setSubmitError(null);
    setSubmitted(false);
  };

  return (
    <section
      id="contacto"
      className="bg-surface-light py-20 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue shadow-xs ring-1 ring-slate-200/80">
            <MessageSquare className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <span>{siteConfig.contact.eyebrow}</span>
          </div>
          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
          >
            {siteConfig.contact.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {siteConfig.contact.description}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Contact Information */}
          <div className="space-y-4 lg:col-span-5">
            <ContactInfoCard icon={MapPin} field={siteConfig.contact.officeAddress} />
            <ContactInfoCard icon={Phone} field={siteConfig.contact.phone} />
            <ContactInfoCard icon={Mail} field={siteConfig.contact.email} />
            <ContactInfoCard icon={Clock} field={siteConfig.contact.hours} />
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-brand-navy">
                  Consulta recibida
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                  Gracias por escribirnos, <span className="font-semibold text-brand-navy">{formData.nombre}</span>. Tu mensaje ha sido registrado correctamente. Nuestro equipo de atención se pondrá en contacto a la brevedad.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-xl bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                    <div className="space-y-1">
                      <p>{submitError}</p>
                      {siteConfig.contact.email.value && (
                        <a
                          href={`mailto:${siteConfig.contact.email.value}?subject=${encodeURIComponent(formData.asunto || "Consulta desde sitio web")}&body=${encodeURIComponent(`Nombre: ${formData.nombre}\nTeléfono: ${formData.telefono || "No indicado"}\n\n${formData.mensaje}`)}`}
                          className="inline-block font-semibold text-red-800 underline hover:text-red-950"
                        >
                          Abrir en tu aplicación de correo
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-nombre"
                      className="block text-sm font-semibold text-brand-navy"
                    >
                      Nombre completo <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-nombre"
                      name="nombre"
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) =>
                        setFormData({ ...formData, nombre: e.target.value })
                      }
                      placeholder="Tu nombre y apellido"
                      className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-correo"
                      className="block text-sm font-semibold text-brand-navy"
                    >
                      Correo electrónico <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-correo"
                      name="correo"
                      type="email"
                      required
                      value={formData.correo}
                      onChange={(e) =>
                        setFormData({ ...formData, correo: e.target.value })
                      }
                      placeholder="nombre@correo.cl"
                      className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-telefono"
                      className="block text-sm font-semibold text-brand-navy"
                    >
                      Teléfono
                    </label>
                    <input
                      id="contact-telefono"
                      name="telefono"
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) =>
                        setFormData({ ...formData, telefono: e.target.value })
                      }
                      placeholder="+56 9 XXXX XXXX"
                      className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-asunto"
                      className="block text-sm font-semibold text-brand-navy"
                    >
                      Asunto <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-asunto"
                      name="asunto"
                      type="text"
                      required
                      value={formData.asunto}
                      onChange={(e) =>
                        setFormData({ ...formData, asunto: e.target.value })
                      }
                      placeholder="Ej: Consulta sobre recorridos 600"
                      className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-mensaje"
                    className="block text-sm font-semibold text-brand-navy"
                  >
                    Mensaje <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-mensaje"
                    name="mensaje"
                    rows={4}
                    required
                    value={formData.mensaje}
                    onChange={(e) =>
                      setFormData({ ...formData, mensaje: e.target.value })
                    }
                    placeholder="Escribe tu consulta, comentario o solicitud..."
                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-navy px-6 py-3.5 text-base font-bold text-white shadow-sm transition-all hover:bg-brand-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-brand-accent" aria-hidden="true" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                        <span>Enviar mensaje</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
