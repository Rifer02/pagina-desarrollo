import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "odontological",
    title: "Sistema Odontológico",
    description:
      "Sistema para gestión de pacientes, turnos, historial clínico y tratamientos.",
    tags: ["Java", "MySQL", "MVC", "DAO"],
    demoUrl: "#",
    codeUrl: "#",
    featured: true,
  },
  {
    id: "dashboard",
    title: "Dashboard Administrativo",
    description:
      "Panel administrativo con estadísticas, gestión de usuarios y reportes.",
    tags: ["Python", "Flask", "MySQL", "Chart.js"],
    demoUrl: "#",
    codeUrl: "#",
    featured: true,
  },
  {
    id: "automation",
    title: "Automatización de Procesos",
    description:
      "Herramienta en Python para automatizar tareas repetitivas y generación de reportes.",
    tags: ["Python", "Selenium", "Excel", "APIs"],
    codeUrl: "#",
    featured: true,
  },
];
