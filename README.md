# Roman Fernan — Portfolio

Portfolio profesional construido con Next.js 14, TypeScript y TailwindCSS.

## Stack

- **Next.js 14** — App Router + Static Export
- **TypeScript** — Tipado estricto
- **TailwindCSS** — Estilos utilitarios
- **Geist Font** — Tipografía de Vercel

## Estructura

```
src/
├── app/
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Root layout + SEO metadata
│   └── page.tsx           # Página principal (composición de secciones)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx     # Navegación sticky + mobile menu
│   │   └── Footer.tsx     # Footer con links y social
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── BenefitsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── AboutSection.tsx
│   │   └── ContactSection.tsx
│   │
│   └── ui/
│       ├── Button.tsx      # Componente reutilizable (primary/secondary/ghost)
│       ├── Badge.tsx       # Tags de tecnologías
│       └── SectionHeader.tsx
│
├── data/
│   ├── navigation.ts      # Links del navbar
│   ├── services.ts        # Servicios ofrecidos
│   ├── projects.ts        # Proyectos del portfolio
│   └── about.ts           # Skills, contacto, social links
│
├── types/
│   └── index.ts           # Tipos TypeScript compartidos
│
└── lib/
    └── utils.ts           # Utilidades (cn para classnames)
```

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Genera una carpeta `out/` con el sitio estático listo para deploy en Vercel, Netlify, GitHub Pages, etc.

## Personalización

1. **Datos**: Editá los archivos en `src/data/` para cambiar proyectos, servicios, skills y contacto.
2. **Colores**: Modificá `tailwind.config.ts` para cambiar la paleta.
3. **SEO**: Actualizá el metadata en `src/app/layout.tsx`.

## Deploy en Vercel

```bash
npx vercel
```
