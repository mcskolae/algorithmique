import { compareText } from "./compare.ts";
import { normalize } from "./text.ts";

/**
 * Algorithmes de recherche (Séance 4).
 */

/**
 * Recherche linéaire — O(n). Fonctionne sur un tableau quelconque (pas besoin de tri).
 * Parcourt les éléments un par un et renvoie l'indice du premier qui vérifie `predicate`, ou -1.
 */
export function linearSearch<T>(items: readonly T[], predicate: (item: T) => boolean): number {
  for (let i = 0; i < items.length; i++) {
    if (predicate(items[i])) {
      return i;
    }
  }
  return -1;
}

/** Variante de la recherche linéaire qui renvoie TOUS les éléments vérifiant `predicate`. */
export function linearSearchAll<T>(items: readonly T[], predicate: (item: T) => boolean): T[] {
  const found: T[] = [];
  for (const item of items) {
    if (predicate(item)) {
      found.push(item);
    }
  }
  return found;
}

/**
 * Recherche binaire (dichotomique) — O(log n). Le tableau DOIT être trié.
 *
 * `compareToTarget(item)` renvoie < 0 si item est avant la cible, > 0 s'il est après, 0 si c'est elle.
 * À chaque tour on regarde le milieu de l'intervalle [low, high] et on élimine la moitié
 * qui ne peut pas contenir la cible. Renvoie l'indice trouvé ou -1.
 */
export function binarySearch<T>(
  sorted: readonly T[],
  compareToTarget: (item: T) => number,
): number {
  let low = 0;
  let high = sorted.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const order = compareToTarget(sorted[middle]);

    if (order === 0) {
      return middle;
    }
    // Le milieu est trop petit : la cible est à droite. Sinon elle est à gauche.
    if (order < 0) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return -1;
}

/**
 * Borne inférieure : premier indice dont l'élément est >= cible (ou sorted.length).
 * Intervalle semi-ouvert [low, high[ ; la boucle s'arrête quand low === high.
 */
export function lowerBound<T>(sorted: readonly T[], compareToTarget: (item: T) => number): number {
  let low = 0;
  let high = sorted.length;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (compareToTarget(sorted[middle]) < 0) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }
  return low;
}

/** Borne supérieure : premier indice dont l'élément est > cible (ou sorted.length). */
export function upperBound<T>(sorted: readonly T[], compareToTarget: (item: T) => number): number {
  let low = 0;
  let high = sorted.length;

  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (compareToTarget(sorted[middle]) <= 0) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }
  return low;
}

/**
 * Tous les éléments égaux à la cible : ils forment un bloc contigu [lowerBound, upperBound[
 * dans un tableau trié. Deux recherches binaires → O(log n) (+ la copie du résultat).
 */
export function binarySearchRange<T>(
  sorted: readonly T[],
  compareToTarget: (item: T) => number,
): T[] {
  return sorted.slice(lowerBound(sorted, compareToTarget), upperBound(sorted, compareToTarget));
}

// Dans un tableau trié par clé, les clés tronquées à la longueur du préfixe restent triées :
// les éléments qui commencent par le préfixe forment donc un bloc contigu.
export function binarySearchPrefix<T>(
  sorted: readonly T[],
  prefix: string,
  getKey: (item: T) => string,
): T[] {
  const target = normalize(prefix);
  return binarySearchRange(sorted, (item) =>
    compareText(getKey(item).slice(0, target.length), target),
  );
}
