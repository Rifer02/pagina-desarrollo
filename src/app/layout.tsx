import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roman Fernan — Desarrollador Backend",
  description:
    "Desarrollo sistemas, páginas web y herramientas personalizadas para organizar, automatizar y mejorar negocios.",
  keywords: [
    "desarrollador backend",
    "automatización",
    "sistemas de gestión",
    "Python",
    "Java",
    "Argentina",
  ],
  authors: [{ name: "Roman Fernan" }],
  creator: "Roman Fernan",
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Roman Fernan — Desarrollador Backend",
    description:
      "Desarrollo sistemas, páginas web y herramientas personalizadas para organizar, automatizar y mejorar negocios.",
    siteName: "Roman Fernan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roman Fernan — Desarrollador Backend",
    description:
      "Desarrollo sistemas, páginas web y herramientas personalizadas para automatizar y mejorar negocios.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080c14",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-surface-900`}
      >
        {children}
      </body>
    </html>
  );
}
