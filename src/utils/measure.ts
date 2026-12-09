import type { Measured } from "../types/index.ts";

// performance.now() est arrondi par les navigateurs (jusqu'à 1 ms) : on répète pour obtenir une moyenne fiable.
/** Exécute fn et renvoie son résultat avec son temps moyen d'exécution en ms. */
export function measure<T>(fn: () => T, minDurationMs = 2, maxRuns = 500): Measured<T> {
  const start = performance.now();
  const result = fn();
  let runs = 1;
  let elapsed = performance.now() - start;

  while (elapsed < minDurationMs && runs < maxRuns) {
    fn();
    runs++;
    elapsed = performance.now() - start;
  }

  return { result, ms: elapsed / runs, runs };
}
