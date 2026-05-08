"use client";

import { useState } from "react";
import { CONTACT_INFO } from "@/data/about";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: "", email: "", message: "" };

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.MouseEvent) {
    e.preventDefault();
    const subject = encodeURIComponent("Proyecto desde portfolio");
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:hola@romanfernan.dev?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contacto" className="py-24 bg-surface-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          title="Contacto"
          subtitle="¿Tenés un proyecto en mente? Hablemos y veamos cómo puedo ayudarte."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact info */}
          <div>
            <ul className="space-y-5">
              {CONTACT_INFO.map((item) => (
                <li key={item.label} className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-zinc-500 text-xs font-semibold uppercase tracking-widest mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white text-sm hover:text-brand-400 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white text-sm">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 rounded-lg bg-surface-700 border border-white/10 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-brand-500/60 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-surface-700 border border-white/10 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-brand-500/60 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-2">
                Mensaje
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Contame sobre tu proyecto..."
                className="w-full px-4 py-3 rounded-lg bg-surface-700 border border-white/10 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-brand-500/60 transition-colors resize-none"
              />
            </div>
            <Button onClick={handleSubmit} size="lg" className="justify-center">
              Enviar mensaje →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
