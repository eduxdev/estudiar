/**
 * PASO 3 — Función utilitaria `cn` (nombre corto de “classNames”).
 *
 * VOCABULARIO:
 * - `export function cn`: función nombrada cn EXPORTADA (otros archivos importan { cn }).
 * - `...inputs`: rest parameters — empaca todos los argumentos en un array `inputs`.
 * - `ClassValue`: tipo que trae clsx (string, objeto condicional, arrays mezclados, etc.).
 * - Orden interno: primero clsx(inputs) fusiona strings/objetos; luego twMerge resuelve conflictos Tailwind.
 *
 * Para explicar: “una sola función para juntar clases sin que Tailwind se contradiga”.
 */
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
