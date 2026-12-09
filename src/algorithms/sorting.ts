import type { CompareFn } from "../types/index.ts";

/**
 * Algorithmes de tri (Séance 5).
 *
 * Les trois fonctions partagent la même signature :
 *  - `items`   : tableau d'entrée, jamais modifié (on travaille sur une copie) ;
 *  - `compare` : fonction de comparaison façon `Array.prototype.sort`
 *                (< 0 si a avant b, > 0 si a après b, 0 si égaux).
 * Elles renvoient un nouveau tableau trié.
 */

/**
 * Tri par insertion — O(n²) en moyenne et au pire, O(n) si le tableau est déjà trié.
 * Stable, en place sur la copie.
 *
 * Principe : la partie gauche du tableau [0, i[ est toujours triée. À chaque tour,
 * on prend l'élément `current` = result[i] et on décale vers la droite tous les éléments
 * de la partie triée qui lui sont strictement supérieurs, puis on l'insère dans le trou.
 */
export function insertionSort<T>(items: readonly T[], compare: CompareFn<T>): T[] {
  const result = items.slice();

  for (let i = 1; i < result.length; i++) {
    const current = result[i];
    let j = i - 1;

    // Décalage des éléments plus grands d'une case vers la droite.
    // Le "> 0" strict garantit la stabilité : un élément égal n'est pas dépassé.
    while (j >= 0 && compare(result[j], current) > 0) {
      result[j + 1] = result[j];
      j--;
    }

    result[j + 1] = current;
  }

  return result;
}

/**
 * Tri rapide (quicksort) — O(n log n) en moyenne, O(n²) au pire. Non stable.
 *
 * Principe « diviser pour régner » : on choisit un pivot, on partitionne le tableau
 * autour de lui, puis on trie récursivement les deux côtés.
 * Le pivot est l'élément du milieu, ce qui évite le pire cas sur un tableau déjà trié.
 */
export function quickSort<T>(items: readonly T[], compare: CompareFn<T>): T[] {
  const result = items.slice();
  quickSortRange(result, 0, result.length - 1, compare);
  return result;
}

/**
 * Trie arr[low..high] (bornes incluses) avec une partition en trois zones
 * (« drapeau hollandais » de Dijkstra) :
 *
 *   [low, lt[   : éléments < pivot
 *   [lt, i[     : éléments = pivot
 *   [i, gt]     : pas encore examinés
 *   ]gt, high]  : éléments > pivot
 *
 * Regrouper les égaux au centre évite la dégradation en O(n²) quand il y a
 * beaucoup de doublons (ex. tri par catégorie). Ils ne sont plus jamais retouchés.
 */
function quickSortRange<T>(arr: T[], low: number, high: number, compare: CompareFn<T>): void {
  // Cas de base de la récursion : 0 ou 1 élément, déjà trié.
  if (low >= high) {
    return;
  }

  const pivot = arr[Math.floor((low + high) / 2)];

  let lt = low;
  let i = low;
  let gt = high;

  while (i <= gt) {
    const order = compare(arr[i], pivot);
    if (order < 0) {
      // Plus petit : on l'envoie dans la zone de gauche.
      swap(arr, lt, i);
      lt++;
      i++;
    } else if (order > 0) {
      // Plus grand : on l'envoie à droite. On n'avance pas i, car l'élément
      // ramené depuis gt n'a pas encore été examiné.
      swap(arr, i, gt);
      gt--;
    } else {
      // Égal au pivot : il reste au centre.
      i++;
    }
  }

  // Appels récursifs sur les zones strictement inférieure et supérieure.
  quickSortRange(arr, low, lt - 1, compare);
  quickSortRange(arr, gt + 1, high, compare);
}

/** Échange deux cases d'un tableau. */
function swap<T>(arr: T[], a: number, b: number): void {
  const tmp = arr[a];
  arr[a] = arr[b];
  arr[b] = tmp;
}

/**
 * Tri fusion (merge sort) — O(n log n) dans tous les cas, O(n) de mémoire. Stable.
 *
 * Principe : on coupe le tableau en deux moitiés, on trie chacune récursivement,
 * puis on fusionne les deux moitiés triées en un seul tableau trié.
 * La profondeur de récursion est log₂(n), et chaque niveau fait n comparaisons au plus.
 */
export function mergeSort<T>(items: readonly T[], compare: CompareFn<T>): T[] {
  // Cas de base : un tableau de 0 ou 1 élément est trié.
  if (items.length <= 1) {
    return items.slice();
  }

  const middle = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, middle), compare);
  const right = mergeSort(items.slice(middle), compare);

  return mergeHalves(left, right, compare);
}

/**
 * Fusionne deux tableaux déjà triés en O(left.length + right.length).
 * On avance deux curseurs et on prend à chaque fois le plus petit des deux éléments en tête.
 */
function mergeHalves<T>(left: T[], right: T[], compare: CompareFn<T>): T[] {
  const result: T[] = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    // "<= 0" : en cas d'égalité on prend l'élément de gauche d'abord → tri stable.
    if (compare(left[i], right[j]) <= 0) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  // Une des deux moitiés est épuisée : on recopie le reste de l'autre.
  while (i < left.length) {
    result.push(left[i++]);
  }
  while (j < right.length) {
    result.push(right[j++]);
  }

  return result;
}
