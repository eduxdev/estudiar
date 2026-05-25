/**
 * PASO 8 — RootLayout: envoltorio GLOBAL de todas las rutas en App Router.
 *
 * ARCHIVO ESPECIAL Next.js:
 * - `app/layout.tsx` debe exportar por defecto un componente layout (aquí RootLayout).
 * - Siempre envuelve `page.tsx` de la misma carpeta y sub-rutas.
 *
 * Imports:
 * - `Metadata`: tipo para describir title/description del documento.
 * - `Geist`, `Geist_Mono`: helpers next/font/google registran fuentes y exponen `.variable` para CSS.
 *
 * CONSTANTES DE FUENTE:
 * - `const geistSans = Geist({ ... })`: objeto configuración; variable CSS `--font-geist-sans`.
 *
 * EXPORT nombrado `metadata`:
 * - objeto compatible con Metadata — Next lo usa para <title> y meta tags.
 *
 * FUNCIÓN `RootLayout`:
 * - Props `{ children }`: Next inyecta el árbol de la página actual (ej. contenido de page.tsx).
 * - Tipo `React.ReactNode`: “cualquier cosa renderizable por React”.
 * - `Readonly<{...}>`: props de solo lectura (convención Next para layouts).
 *
 * JSX:
 * - `<html lang="es">`: idioma del documento (accesibilidad + SEO).
 * - `<body>` contiene ThemeProvider y `{children}` dentro — así el tema rodea toda la UI.
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "linkTree / Ricardo",
  description: "Linktree personal desarrollado con Next.js y Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
