import { PROJECTS } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/types";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-xl border border-white/8 bg-surface-700 overflow-hidden hover:border-brand-500/30 transition-all duration-200 group">
      {/* Preview placeholder */}
      <div className="h-44 bg-surface-600 flex items-center justify-center border-b border-white/5">
        <div className="text-center">
          <div className="w-10 h-10 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center mx-auto mb-2">
            <span className="text-brand-400 text-lg">
              {project.title.charAt(0)}
            </span>
          </div>
          <span className="text-zinc-600 text-xs font-mono">{project.id}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white font-semibold text-base mb-2 group-hover:text-brand-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-zinc-500 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {project.demoUrl && (
            <Button href={project.demoUrl} size="sm">
              Ver demo
            </Button>
          )}
          {project.codeUrl && (
            <Button href={project.codeUrl} variant="secondary" size="sm">
              Ver código ⌥
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="proyectos" className="py-24 bg-surface-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          title="Proyectos"
          subtitle="Algunos trabajos recientes y personales."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center">
          <Button
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            Ver todos los proyectos →
          </Button>
        </div>
      </div>
    </section>
  );
}
