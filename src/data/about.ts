import type { Skill, ContactInfo, SocialLink, FooterLink } from "@/types";

export const SKILLS: Skill[] = [
  { name: "Python", category: "backend" },
  { name: "Java", category: "backend" },
  { name: "Flask", category: "backend" },
  { name: "MySQL", category: "backend" },
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Git", category: "tools" },
  { name: "Selenium", category: "tools" },
  { name: "APIs REST", category: "tools" },
];

export const CONTACT_INFO: ContactInfo[] = [
  {
    icon: "📱",
    label: "WhatsApp",
    value: "+54 9 11 1234 5578",
    href: "https://wa.me/5491112345578",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "hola@romanfernan.dev",
    href: "mailto:hola@romanfernan.dev",
  },
  {
    icon: "📍",
    label: "Ubicación",
    value: "Argentina",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "WhatsApp", href: "https://wa.me/5491112345578", icon: "whatsapp" },
];

export const FOOTER_LINKS: FooterLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];
