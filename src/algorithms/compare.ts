import type { CompareFn, SortDirection } from "../types/index.ts";

/** Comparateur de chaînes en français, insensible à la casse/aux accents, « 2 » < « 10 ». */
const collator = new Intl.Collator("fr", { sensitivity: "base", numeric: true });

/**
 * Fabrique une fonction de comparaison sur la propriété `key` (nombres comparés par soustraction,
 * texte par le collator). Le sens descendant inverse simplement le signe du résultat.
 */
export function compareBy<T, K extends keyof T>(
  key: K,
  direction: SortDirection = "asc",
): CompareFn<T> {
  const sign = direction === "asc" ? 1 : -1;

  return (a, b) => {
    const left = a[key];
    const right = b[key];
    const order =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : collator.compare(String(left), String(right));
    return order * sign;
  };
}

// Ordre brut des codes Unicode : le tri et la recherche binaire doivent partager exactement le même ordre.
export function compareText(a: string, b: string): number {
  if (a < b) {
    return -1;
  }
  if (a > b) {
    return 1;
  }
  return 0;
}
