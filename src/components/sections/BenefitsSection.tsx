const BENEFITS = [
  { icon: "📁", label: "Mejor organización" },
  { icon: "⏱️", label: "Ahorro de tiempo" },
  { icon: "✅", label: "Menos errores" },
  { icon: "⭐", label: "Más profesionalismo" },
  { icon: "📈", label: "Escalabilidad" },
  { icon: "⚙️", label: "Soluciones a medida" },
];

export function BenefitsSection() {
  return (
    <section className="py-16 bg-surface-900 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-white font-bold text-2xl mb-10">
          ¿Qué obtenés?
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {BENEFITS.map((b) => (
            <div key={b.label} className="flex flex-col items-center gap-2 text-center">
              <span className="text-2xl">{b.icon}</span>
              <span className="text-zinc-400 text-sm">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
