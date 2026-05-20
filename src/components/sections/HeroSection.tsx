import { Button } from "@/components/ui/Button";
import GrowthChart from "@/components/graphics/growth-chart";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center bg-surface-900 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-brand-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            Disponible para proyectos
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
            Soluciones digitales
            <br />
            para negocios y{" "}
            <span className="text-brand-400">automatización de procesos</span>
          </h1>

          <p className="text-zinc-400 text-lg leading-relaxed mb-10 max-w-xl">
            Desarrollo sistemas, páginas web y herramientas personalizadas para
            organizar, automatizar y mejorar negocios.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-16">
            <Button href="#proyectos" size="lg">
              → Ver proyectos
            </Button>
            <Button href="#contacto" variant="secondary" size="lg">
              💬 Contactar
            </Button>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-6 text-sm text-zinc-500">
            {["Sistemas a medida", "Código limpio", "Soporte y mantenimiento"].map(
              (feature) => (
                <span key={feature} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-brand-500" />
                  {feature}
                </span>
              )
            )}
          </div>
        </div>

        {/* Growth Chart */}
        <div className="absolute top-[49%] right-0 transform -translate-y-1/2 translate-x-10 w-1/2 hidden lg:block">
          <GrowthChart />
        </div>
      </div>
    </section>
  );
}
