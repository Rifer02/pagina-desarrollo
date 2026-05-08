// ─── Navigation ───────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

// ─── Services ─────────────────────────────────────────────────
export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

// ─── Projects ─────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  codeUrl?: string;
  featured?: boolean;
}

// ─── About ────────────────────────────────────────────────────
export interface Skill {
  name: string;
  category: "backend" | "frontend" | "tools";
}

// ─── Contact ──────────────────────────────────────────────────
export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  href?: string;
}

// ─── Footer ───────────────────────────────────────────────────
export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
