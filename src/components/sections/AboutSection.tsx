import { SKILLS } from "@/data/about";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

const CATEGORY_LABELS: Record<string, string> = {
  backend: "Backend",
  frontend: "Frontend",
  tools: "Herramientas",
};

export function AboutSection() {
  const categories = ["backend", "frontend", "tools"] as const;

  return (
    <section id="sobre-mi" className="py-24 bg-surface-800">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader title="Sobre mí" align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="text-zinc-400 text-base leading-relaxed mb-4">
              Soy estudiante de programación enfocado en backend, automatización
              y arquitectura de software.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed mb-8">
              Me apasiona crear soluciones útiles, escalables y bien
              estructuradas que ayuden a negocios a crecer y trabajar mejor.
            </p>

            {/* Skills */}
            <div className="space-y-5 mb-8">
              {categories.map((cat) => {
                const catSkills = SKILLS.filter((s) => s.category === cat);
                return (
                  <div key={cat}>
                    <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">
                      {CATEGORY_LABELS[cat]}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {catSkills.map((skill) => (
                        <span
                          key={skill.name}
                          className="px-3 py-1.5 rounded-md bg-surface-600 border border-white/8 text-zinc-300 text-xs font-mono"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <Button href="#contacto" size="md">
              Conocer más →
            </Button>
          </div>

          {/* Visual card */}
          <div className="flex justify-center">
            <div className="w-72 h-80 rounded-2xl bg-surface-700 border border-white/8 flex items-end overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-transparent" />
              <div className="relative p-6 w-full">
                <div className="w-12 h-12 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center mb-3">
                  <span className="text-brand-400 text-xl font-bold font-mono">RF</span>
                </div>
                <p className="text-white font-semibold text-sm">Roman Fernan</p>
                <p className="text-zinc-500 text-xs mt-0.5">Backend Developer · Argentina</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
