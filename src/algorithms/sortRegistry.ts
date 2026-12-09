import type { CompareFn, SortAlgorithm } from "../types/index.ts";
import { insertionSort, mergeSort, quickSort } from "./sorting.ts";

/** Liste des algorithmes de tri proposés dans l'interface (ordre d'affichage du sélecteur). */

export const SORT_ALGORITHM_NAMES: readonly SortAlgorithm[] = ["insertion", "quick", "merge"];

/** Libellé et complexité affichés pour chaque algorithme. */
export const SORT_ALGORITHMS: Record<SortAlgorithm, { label: string; complexity: string }> = {
  insertion: { label: "Tri par insertion", complexity: "O(n²)" },
  quick: { label: "Tri rapide", complexity: "O(n log n)" },
  merge: { label: "Tri fusion", complexity: "O(n log n)" },
};

/** Aiguille vers l'algorithme de tri choisi par l'utilisateur. */
export function sortWith<T>(
  algorithm: SortAlgorithm,
  items: readonly T[],
  compare: CompareFn<T>,
): T[] {
  switch (algorithm) {
    case "insertion":
      return insertionSort(items, compare);
    case "quick":
      return quickSort(items, compare);
    case "merge":
      return mergeSort(items, compare);
    default: {
      const unhandled: never = algorithm;
      throw new Error(`Algorithme de tri inconnu : ${String(unhandled)}`);
    }
  }
}
