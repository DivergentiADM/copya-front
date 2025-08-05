// utils/classnames.ts
export function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes
    .filter(Boolean) // Elimina valores falsy
    .join(' '); // Combina con espacios
}