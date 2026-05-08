import { SERVICES } from "@/data/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Service } from "@/types";

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group p-6 rounded-xl border border-white/8 bg-surface-700 hover:bg-surface-600 hover:border-brand-500/30 transition-all duration-200">
      <span className="text-3xl mb-4 block">{service.icon}</span>
      <h3 className="text-white font-semibold text-base mb-2 group-hover:text-brand-400 transition-colors">
        {service.title}
      </h3>
      <p className="text-zinc-500 text-sm leading-relaxed">{service.description}</p>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="servicios" className="py-24 bg-surface-800">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          title="Servicios"
          subtitle="Soluciones completas para que tu negocio funcione mejor."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
