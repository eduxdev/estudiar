/**
 * PASO 7 — Adaptador CLIENTE para la librería `next-themes`.
 *
 * `"use client"` (directiva Next.js):
 * - Marca este archivo como Client Component — puede usar hooks y estado del navegador.
 * - Sin esto, Next trataría el archivo como Server Component por defecto en App Router.
 *
 * Imports:
 * - `import * as React`: namespace React — accedemos React.ComponentProps, etc.
 * - `{ ThemeProvider as NextThemesProvider }`: renombramos la export ThemeProvider de la librería
 *   para evitar choque de nombres con nuestra función ThemeProvider.
 *
 * Tipos:
 * - `ThemeProviderProps`: alias del tipo de props que acepta el ThemeProvider original de la librería.
 *   `React.ComponentProps<typeof NextThemesProvider>` significa “las mismas props que ese componente”.
 *
 * Función exportada nombrada:
 * - `export function ThemeProvider({ children, ...props })`:
 *   - `children`: contenido React anidado (en layout.tsx será toda la app).
 *   - `...props`: rest spread — el resto de props se reenvían sin nombrarlas una a una (attribute, defaultTheme…).
 *
 * Retorno: envuelve children con NextThemesProvider pasándole todas las props.
 */
"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
