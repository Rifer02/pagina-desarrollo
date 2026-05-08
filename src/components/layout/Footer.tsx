import { FOOTER_LINKS, SOCIAL_LINKS } from "@/data/about";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-900 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-brand-500 font-bold text-xl font-mono">RF</span>
              <span className="text-white font-semibold text-sm">Roman Fernan</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Desarrollo soluciones. Creo valor.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-500 hover:text-zinc-200 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4">Redes</h3>
            <ul className="space-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-zinc-200 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 text-center">
          <p className="text-zinc-600 text-xs">
            © {year} Roman Fernandez . Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
